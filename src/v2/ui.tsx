import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { SIcon, SiteIconSprite } from "../site/components/SiteIcon";
import { LAND_MASK, MASK_COLS, MASK_LAT0, MASK_ROWS, MASK_STEP } from "../site/data/worldMask.generated";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "../lib/motion";
import { TOP_CATEGORIES } from "../site/data/catalogue";
import { COMPANY, QUOTE } from "./content";
import "./v2.css";

export { SIcon };

export const NAV = [
  { to: "/about-us", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/exim-training", label: "EXIM Training" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

/** Shell for every V2 subpage. The homepage brings its own hero (and header) from the Earth section. */
export function SiteLayout() {
  return (
    <div className="v2">
      <SiteIconSprite />
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </div>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <header className="v2-header">
      <Link to="/" className="v2-brand" aria-label={`${COMPANY.shortName}, home`}>
        <span className="v2-mark" aria-hidden="true" />
        <span>Pratibhashyam</span>
      </Link>
      <nav className={`v2-nav${open ? " is-open" : ""}`} aria-label="Primary" id="v2-nav">
        {NAV.map((n) => <NavLink key={n.to} to={n.to}>{n.label}</NavLink>)}
      </nav>
      <Link to="/contact#quote" className="v2-btn v2-btn-ice v2-header-cta">Get a quote</Link>
      <button className="v2-menu" aria-expanded={open} aria-controls="v2-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
        <SIcon name={open ? "x" : "menu"} />
      </button>
    </header>
  );
}

/* shortcut: interim footer, replace when the footer inspiration arrives. */
/* Closing CTA over a night-sky panel, then a frosted sheet with the links and the name set full width. */
const FOOTER_COLS = [
  { title: "Company", links: NAV.filter((n) => n.to !== "/products").map((n) => ({ label: n.label, to: n.to })) },
  { title: "Products", links: TOP_CATEGORIES.map((c) => ({ label: c.title, to: c.path })) },
  {
    title: "Connect",
    links: [
      { label: "Call us", href: COMPANY.phoneHref },
      { label: "WhatsApp", href: `https://wa.me/91${COMPANY.phoneRaw}` },
      { label: "Email us", href: `mailto:${COMPANY.email}` },
      { label: "Directions", href: COMPANY.mapHref },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="v2-footer">
      <div className="v2-footer-cta">
        <p className="v2-footer-pill"><i aria-hidden="true" />Shipping to 15+ countries</p>
        <h2><Hl t="Ready to source *from India?*" /></h2>
        <p className="v2-footer-lede">Tell us the product, grade and destination port. Our team replies within one working day with a clear, no-obligation quotation.</p>
        <div className="v2-footer-actions">
          <Link to="/contact#quote" className="v2-footer-primary">Request a quote <span aria-hidden="true"><SIcon name="arrow-ur" /></span></Link>
          <a href={`mailto:${COMPANY.email}`} className="v2-footer-mail">{COMPANY.email}</a>
        </div>
      </div>

      <div className="v2-footer-sheet">
        <div className="v2-footer-legal">
          <span>© {new Date().getFullYear()} {COMPANY.legalName}</span>
          <span>All rights reserved</span>
        </div>
        <div className="v2-footer-main">
          <div className="v2-footer-about">
            <p>Indian produce and products, exported end to end.</p>
            <span>Nagpur, India · Dubai, UAE</span>
          </div>
          <nav className="v2-footer-cols" aria-label="Footer">
            {FOOTER_COLS.map((col) => (
              <div key={col.title}>
                <h3>{col.title}</h3>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {"to" in l
                        ? <Link to={l.to}>{l.label}</Link>
                        : <a href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l.label}</a>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        {/* The name fills the sheet's width at any size; textLength spreads the letters to the exact edge */}
        <svg className="v2-footer-mark" viewBox="0 0 1000 124" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
          <defs>
            <linearGradient id="v2-footer-mark-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f4f7fb" />
              <stop offset="1" stopColor="#b7cdeb" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <text x="0" y="104" textLength="1000" lengthAdjust="spacing" fill="url(#v2-footer-mark-fill)">Pratibhashyam</text>
        </svg>
      </div>
    </footer>
  );
}

/** Renders `*words*` in a heading in the icy accent colour (keeps headings editable as plain strings). */
export const Hl = ({ t }: { t: string }) => <>{t.split("*").map((part, i) => (i % 2 ? <em key={i} className="v2-hl">{part}</em> : part))}</>;

/** Title band for subpages: the horizon light from the design references. */
export function PageHero({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return (
    <section className="v2-pagehero">
      <h1><Hl t={title} /></h1>
      {text && <p>{text}</p>}
      {children}
    </section>
  );
}

/** Fades `[data-reveal]` children up as they enter. Content stays visible without JS or with reduced motion. */
export function useReveal() {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    gsap.set(els, { opacity: 0, y: 28, filter: "blur(6px)" });
    ScrollTrigger.batch(els, {
      start: "top 88%",
      once: true,
      onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, ease: "expo.out", stagger: 0.07, overwrite: true }),
    });
  }, { scope });
  return scope;
}

/* ───────── Quote form: no backend yet, so it hands off to WhatsApp (or email). ───────── */

const EMPTY = { first: "", last: "", phone: "", email: "", country: "", product: "", spec: "" };

export function QuoteForm({ id }: { id?: string }) {
  const [f, setF] = useState(EMPTY);
  const [sent, setSent] = useState<"" | "whatsapp" | "email" | "delivered" | "sending" | "error">("");
  const [error, setError] = useState("");
  const [trap, setTrap] = useState(""); // honeypot, hidden from people
  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => setF((s) => ({ ...s, [k]: e.target.value }));

  const message = () => [
    `Quote request: ${f.product}`,
    `Name: ${f.first} ${f.last}`,
    `Mobile: ${f.phone}`,
    `Email: ${f.email}`,
    `Country: ${f.country}`,
    f.spec && `Specification: ${f.spec}`,
  ].filter(Boolean).join("\n");

  const openMailApp = () => {
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(`Quote request: ${f.product}`)}&body=${encodeURIComponent(message())}`;
    setSent("email");
  };

  /* "Send by email" posts to /api/quote (server sends through Resend). If the endpoint isn't configured
     or can't be reached, it falls back to opening the visitor's email app, so the form always works. */
  const sendEmail = async () => {
    setSent("sending"); setError("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...f, website: trap }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; error?: string };
      if (res.ok && data.ok) { setSent("delivered"); setF(EMPTY); return; }
      if (res.status === 503 || res.status === 404 || res.status === 405) return openMailApp(); // not configured / no backend
      setError(data.error || "Something went wrong."); setSent("error");
    } catch {
      openMailApp();
    }
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if ((e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email") { void sendEmail(); return; }
    window.open(`https://wa.me/${QUOTE.whatsapp}?text=${encodeURIComponent(message())}`, "_blank", "noopener");
    setSent("whatsapp");
  };

  return (
    <form className="v2-form" id={id} onSubmit={submit}>
      <div className="v2-form-row">
        <Field label="First name"><input required value={f.first} onChange={set("first")} autoComplete="given-name" /></Field>
        <Field label="Last name"><input required value={f.last} onChange={set("last")} autoComplete="family-name" /></Field>
      </div>
      <div className="v2-form-row">
        <Field label="Mobile number"><input required type="tel" inputMode="tel" pattern="[+0-9 ()-]{7,}" value={f.phone} onChange={set("phone")} autoComplete="tel" placeholder="+971 50 123 4567" /></Field>
        <Field label="Business email"><input required type="email" value={f.email} onChange={set("email")} autoComplete="email" placeholder="you@company.com" /></Field>
      </div>
      <div className="v2-form-row">
        <Field label="Country"><input required value={f.country} onChange={set("country")} autoComplete="country-name" /></Field>
        <Field label="Product">
          <select required value={f.product} onChange={set("product")}>
            <option value="" disabled>Select a product</option>
            {QUOTE.products.map((p) => <option key={p}>{p}</option>)}
          </select>
        </Field>
      </div>
      <Field label="Specification" optional>
        <textarea rows={4} value={f.spec} onChange={set("spec")} placeholder="Grade, quantity, packing, destination port, shipping terms" />
      </Field>
      <input type="text" name="website" value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
      <div className="v2-form-actions">
        <button type="submit" value="whatsapp" className="v2-btn v2-btn-ice">Send on WhatsApp <SIcon name="send" /></button>
        <button type="submit" value="email" className="v2-btn v2-btn-ghost" disabled={sent === "sending"}>{sent === "sending" ? "Sending…" : "Send by email"}</button>
      </div>
      <p className="v2-form-note" aria-live="polite">
        {sent === "whatsapp" && "WhatsApp opened in a new tab with your request filled in. Press send there to reach us."}
        {sent === "email" && "Your email app should now be open with your request ready to send."}
        {sent === "delivered" && "Thank you. Your request has reached our team, and we'll reply with a quotation."}
        {sent === "error" && error}
        {(!sent || sent === "sending") && "Send on WhatsApp, or by email straight to our team. Nothing is stored on this site."}
      </p>
    </form>
  );
}

function Field({ label, optional, children }: { label: string; optional?: boolean; children: ReactNode }) {
  return (
    <label className="v2-field">
      <span>{label}{optional && <em> (optional)</em>}</span>
      {children}
    </label>
  );
}

/* ───────── Dotted world map from the Natural Earth land mask ───────── */

export function WorldMap({ pins }: { pins: { title: string; text: string; lon: number; lat: number }[] }) {
  const dots: string[] = [];
  LAND_MASK.forEach((row, y) => { for (let x = 0; x < row.length; x++) if (row[x] === "#") dots.push(`M${x * 10 + 5} ${y * 10 + 5}h0`); });
  return (
    <div className="v2-world">
      <svg viewBox={`0 0 ${MASK_COLS * 10} ${MASK_ROWS * 10}`} aria-hidden="true"><path d={dots.join("")} /></svg>
      {pins.map((p) => (
        <div key={p.title} className="v2-pin" style={{ left: `${((p.lon + 180) / 360) * 100}%`, top: `${((MASK_LAT0 - p.lat) / (MASK_ROWS * MASK_STEP)) * 100}%` }}>
          <i aria-hidden="true" />
          <span><b>{p.title}</b> {p.text}</span>
        </div>
      ))}
    </div>
  );
}
