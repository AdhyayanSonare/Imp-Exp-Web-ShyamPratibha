# Quote emails (Resend)

How the "Request a quote" form delivers email, and what is still needed to switch it on.

## Flow

```
Contact page form (src/v2/ui.tsx → QuoteForm)
   │  "Send by email": POST /api/quote  { first, last, phone, email, country, product, spec, website* }
   ▼
Serverless function  (api/quote.ts → server/quote.ts → handleQuote)
   │  1. method / content-type / size checks
   │  2. same-origin check (CSRF)            → 403
   │  3. rate limit, 5 per IP per 10 min     → 429
   │  4. validate + trim + strip control chars → 400
   │  5. honeypot (*website) filled → fake 200, nothing sent
   │  6. POST https://api.resend.com/emails  (Bearer RESEND_API_KEY)
   │        from: QUOTE_FROM_EMAIL · to: QUOTE_TO_EMAIL · reply_to: buyer
   │  7. optional acknowledgement to the buyer (QUOTE_AUTOREPLY=true)
   ▼
{ ok: true, id }  → form shows "Your request has reached our team"
```

"Send on WhatsApp" is unchanged and never touches the server.

**Fallback:** when the endpoint answers 503 (not configured), 404 or 405 (no backend, e.g. a static-only
host), or the network fails, the form opens the visitor's email app with the request prefilled, as it did before.
The site keeps working at every stage of setup.

## Files

| File | Role |
|---|---|
| `server/quote.ts` | Platform-neutral handler (Web `Request` → `Response`): validation, guards, email templates, Resend call |
| `api/quote.ts` | Vercel serverless entry (`POST /api/quote`) |
| `vite.config.ts` | Dev-only middleware so `npm run dev` serves the same endpoint using `.env.local` |
| `src/v2/ui.tsx` | `QuoteForm`: posts to the API, shows sending/sent/error states, falls back to `mailto:` |
| `.env.example` | Every variable, documented |
| `.env.local` | Local secrets (git-ignored by `*.local`) |

## Environment variables (server-only, never `VITE_`-prefixed)

| Variable | Status | Notes |
|---|---|---|
| `RESEND_API_KEY` | Set in `.env.local` | Must also be added in the host's dashboard |
| `QUOTE_TO_EMAIL` | **Pending** | The inbox that receives quotes. Comma-separate for several |
| `QUOTE_FROM_EMAIL` | Pending (needs domain) | e.g. `Pratibhashyam Website <quotes@pratibhashyamexports.com>` |
| `QUOTE_AUTOREPLY` | `false` | Turn on after the domain is verified |
| `QUOTE_ALLOWED_ORIGINS` | empty | Add preview URLs if needed |

## Go-live checklist

1. **Verify the domain in Resend** (Resend → Domains → add `pratibhashyamexports.com`, then add the DNS records it
   shows: SPF, DKIM, and optionally DMARC). Without this, Resend only sends from `onboarding@resend.dev` and only to
   the Resend account owner's own address.
2. Set `QUOTE_TO_EMAIL` (and `QUOTE_FROM_EMAIL` on the verified domain).
3. Deploy on a host that runs `api/` functions (Vercel works as-is). For Netlify or Cloudflare, add a two-line
   wrapper that calls `handleQuote` from `server/quote.ts`.
4. Add the same variables in the host's environment settings, then submit a test quote.
5. Optional hardening if spam appears: Cloudflare Turnstile on the form, or a shared rate-limit store (Upstash/KV);
   the in-memory limiter only stops bursts on a warm instance.

## Testing locally

`npm run dev` reads `.env.local`. With `QUOTE_TO_EMAIL` empty, "Send by email" falls back to the mail app.
To exercise real delivery without a verified domain, set `QUOTE_TO_EMAIL=delivered@resend.dev` (Resend's test inbox)
and check the email under Resend → Emails.
