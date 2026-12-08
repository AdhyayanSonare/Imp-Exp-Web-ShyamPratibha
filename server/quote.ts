/* Quote-request email handler (Resend).
   Platform-neutral: takes a standard Web `Request`, returns a `Response`. The same function runs in
   `api/quote.ts` (Vercel serverless, production) and in the Vite dev server (see vite.config.ts).
   No SDK dependency: one HTTPS call to https://api.resend.com/emails.

   The API key is read from the server environment only and must never be imported by `src/`. */

export interface QuoteEnv {
  /** Resend API key (re_...). Required. */
  RESEND_API_KEY?: string;
  /** Inbox that receives quote requests, e.g. "exports@pratibhashyamexports.com". Required to enable sending. */
  QUOTE_TO_EMAIL?: string;
  /** Sender. Must be on a domain verified in Resend, e.g. "Pratibhashyam Website <quotes@pratibhashyamexports.com>".
      Until a domain is verified, Resend only allows "onboarding@resend.dev" and only to the account owner's address. */
  QUOTE_FROM_EMAIL?: string;
  /** "true" sends the buyer an acknowledgement email. Needs a verified domain. Off by default. */
  QUOTE_AUTOREPLY?: string;
  /** Comma-separated origins allowed to post (CSRF guard), e.g. "https://pratibhashyamexports.com". Empty = same-origin only. */
  QUOTE_ALLOWED_ORIGINS?: string;
}

export interface QuotePayload {
  first: string; last: string; phone: string; email: string; country: string; product: string; spec?: string;
  /** Honeypot: hidden field real users never fill. */
  website?: string;
}

const LIMITS = { first: 60, last: 60, phone: 30, email: 120, country: 80, product: 80, spec: 3000 } as const;
const EMAIL_RE = /^[^\s@<>()[\]]+@[^\s@<>()[\]]+\.[^\s@<>()[\]]{2,}$/;
const PHONE_RE = /^[+0-9 ()-]{7,30}$/;

/* Best-effort rate limit: per warm instance, 5 requests per IP per 10 minutes. Serverless instances are
   short-lived, so this only stops bursts; add Upstash/KV or Cloudflare Turnstile if spam appears. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
function rateLimited(ip: string, now = Date.now()) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const json = (status: number, body: Record<string, unknown>, extra: HeadersInit = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...extra } });

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "");

export function validate(raw: unknown): { ok: true; data: QuotePayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") return { ok: false, error: "Invalid request." };
  const r = raw as Record<string, unknown>;
  const data: QuotePayload = {
    first: clean(r.first, LIMITS.first), last: clean(r.last, LIMITS.last), phone: clean(r.phone, LIMITS.phone),
    email: clean(r.email, LIMITS.email), country: clean(r.country, LIMITS.country), product: clean(r.product, LIMITS.product),
    spec: clean(r.spec, LIMITS.spec), website: clean(r.website, 200),
  };
  for (const k of ["first", "last", "phone", "email", "country", "product"] as const) if (!data[k]) return { ok: false, error: `Missing ${k}.` };
  if (!EMAIL_RE.test(data.email)) return { ok: false, error: "Please enter a valid email address." };
  if (!PHONE_RE.test(data.phone)) return { ok: false, error: "Please enter a valid mobile number." };
  return { ok: true, data };
}

export function renderInternal(q: QuotePayload, meta: { ip: string; at: string }) {
  const rows: [string, string][] = [
    ["Name", `${q.first} ${q.last}`], ["Mobile", q.phone], ["Email", q.email], ["Country", q.country], ["Product", q.product],
    ["Specification", q.spec || "—"],
  ];
  const text = [`New quote request from the website`, "", ...rows.map(([k, v]) => `${k}: ${v}`), "", `Received ${meta.at} · IP ${meta.ip}`].join("\n");
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#08142b;max-width:560px">
  <h2 style="font-size:18px;margin:0 0 16px">New quote request</h2>
  <table cellpadding="8" style="border-collapse:collapse;width:100%">${rows.map(([k, v]) =>
    `<tr><td style="color:#56657c;width:130px;vertical-align:top;border-bottom:1px solid #e3e9f2">${k}</td><td style="border-bottom:1px solid #e3e9f2;white-space:pre-wrap">${esc(v)}</td></tr>`).join("")}</table>
  <p style="color:#92a2ba;font-size:12px;margin-top:16px">Received ${esc(meta.at)} · IP ${esc(meta.ip)} · Reply to this email to answer the buyer directly.</p></div>`;
  return { subject: `Quote request: ${q.product} — ${q.first} ${q.last} (${q.country})`, text, html };
}

export function renderAck(q: QuotePayload) {
  const text = `Dear ${q.first},\n\nThank you for your enquiry about ${q.product}. Our team has received your request and will reply with a quotation.\n\nPratibhashyam Exports Pvt Ltd\nNagpur, India · +91 72496 04373`;
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#08142b;max-width:560px"><p>Dear ${esc(q.first)},</p><p>Thank you for your enquiry about <strong>${esc(q.product)}</strong>. Our team has received your request and will reply with a quotation.</p><p style="color:#56657c">Pratibhashyam Exports Pvt Ltd<br>Nagpur, India · +91 72496 04373</p></div>`;
  return { subject: "We've received your quote request", text, html };
}

async function resendSend(key: string, body: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  const data = (await res.json().catch(() => ({}))) as { id?: string; message?: string; name?: string };
  return { ok: res.ok, status: res.status, id: data.id, error: data.message ?? data.name };
}

export async function handleQuote(req: Request, env: QuoteEnv): Promise<Response> {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });
  if (req.method !== "POST") return json(405, { ok: false, error: "Method not allowed." }, { allow: "POST" });

  // Not configured yet (no key or no destination inbox): the client falls back to the mailto flow.
  if (!env.RESEND_API_KEY || !env.QUOTE_TO_EMAIL) return json(503, { ok: false, code: "not_configured", error: "Email delivery is not configured." });

  // CSRF guard: only accept posts from our own pages.
  const origin = req.headers.get("origin");
  const allowed = (env.QUOTE_ALLOWED_ORIGINS ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const self = new URL(req.url).origin;
  if (origin && origin !== self && !allowed.includes(origin)) return json(403, { ok: false, error: "Forbidden." });

  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return json(415, { ok: false, error: "Expected JSON." });
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return json(413, { ok: false, error: "Request too large." });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return json(429, { ok: false, error: "Too many requests. Please try again in a few minutes." });

  const parsed = validate(await req.json().catch(() => null));
  if (!parsed.ok) return json(400, { ok: false, error: parsed.error });
  const q = parsed.data;
  if (q.website) return json(200, { ok: true }); // honeypot tripped: pretend success, send nothing

  const from = env.QUOTE_FROM_EMAIL || "Pratibhashyam Website <onboarding@resend.dev>";
  const at = new Date().toISOString();
  const mail = renderInternal(q, { ip, at });

  const sent = await resendSend(env.RESEND_API_KEY, {
    from, to: env.QUOTE_TO_EMAIL.split(",").map((s) => s.trim()), reply_to: q.email,
    subject: mail.subject, text: mail.text, html: mail.html, tags: [{ name: "source", value: "website-quote" }],
  });

  if (!sent.ok) {
    console.error("[quote] Resend error", sent.status, sent.error);
    return json(502, { ok: false, code: "send_failed", error: "We couldn't send your request. Please try WhatsApp or email us directly." });
  }

  if (env.QUOTE_AUTOREPLY === "true") {
    const ack = renderAck(q);
    const r = await resendSend(env.RESEND_API_KEY, { from, to: [q.email], subject: ack.subject, text: ack.text, html: ack.html });
    if (!r.ok) console.warn("[quote] acknowledgement not sent", r.status, r.error); // never fails the main request
  }

  return json(200, { ok: true, id: sent.id });
}
