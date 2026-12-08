import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { SiteIconSprite } from "../site/components/SiteIcon";
import { TOP_CATEGORIES } from "../site/data/catalogue";
import { FARM_TO_CONTAINER } from "../site/data/pages";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "../lib/motion";
import { ABOUT_INTRO, CERTIFICATES, DIRECTORS, PRESENCE, SAMPLE_CERTIFICATES, STATS, WHY_US, type SampleCertificate } from "./content";
import EarthHero from "./EarthHero";
import { Footer, Header, Hl, SIcon, WorldMap, useReveal } from "./ui";

export default function Home() {
  const scope = useReveal();
  return (
    <div className="v2" ref={scope}>
      <SiteIconSprite />
      <Header />
      <EarthHero />
      <main id="main">
        <About />
        <Products />
        <Process />
        <WhyUs />
        <Certificates />
        <Directors />
        <Presence />
      </main>
      <Footer />
    </div>
  );
}

/** Section title row: big heading left, supporting copy right. */
function Head({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return (
    <header className="v2-head" data-reveal>
      <h2><Hl t={title} /></h2>
      <div className="v2-head-side">
        {text && <p>{text}</p>}
        {children}
      </div>
    </header>
  );
}

/* ───────── About: one statement, then the numbers in a ruled row ───────── */

function About() {
  const root = useRef<HTMLElement>(null);
  const words = (t: string, cls: string) => t.split(" ").map((w, i) => <span key={cls + i} className={`v2-w ${cls}`}>{w} </span>);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const q = gsap.utils.selector(root);
    // Statement: words light up one by one as it scrolls through the viewport
    gsap.fromTo(q(".v2-w"), { opacity: 0.12 }, {
      opacity: 1, ease: "none", stagger: 0.05,
      scrollTrigger: { trigger: q(".v2-statement")[0], start: "top 80%", end: "bottom 45%", scrub: 0.6 },
    });
    // Metrics: the rules draw across, then each cell rises in and its number counts up; replays on re-entry
    const grid = q(".v2-metrics")[0];
    const tl = gsap.timeline({ paused: true });
    tl.fromTo(grid, { "--rule": 0 }, { "--rule": 1, duration: 1.1, ease: "expo.inOut" });
    q(".v2-metric").forEach((cell, i) => {
      const num = cell.querySelector<HTMLElement>("[data-to]")!;
      const to = Number(num.dataset.to);
      const n = { v: 0 };
      const at = 0.25 + i * 0.14;
      tl.fromTo(cell, { opacity: 0, y: 32, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "expo.out" }, at);
      tl.fromTo(n, { v: 0 }, {
        v: to, duration: 2.4, ease: "power2.out",
        onUpdate: () => { num.textContent = Math.round(n.v).toLocaleString("en-IN"); },
      }, at);
    });
    tl.progress(0);
    ScrollTrigger.create({
      trigger: grid, start: "top 85%", end: "bottom top",
      onEnter: () => tl.restart(), onEnterBack: () => tl.restart(),
      onLeaveBack: () => tl.pause(0),
    });
    // The whole block eases out as it scrolls away upward
    gsap.to(q(".v2-about-inner")[0], {
      opacity: 0.25, y: -40, ease: "none",
      scrollTrigger: { trigger: root.current, start: "bottom 70%", end: "bottom top", scrub: true },
    });
  }, { scope: root });

  return (
    <section className="v2-section v2-about" id="about" ref={root}>
      <div className="v2-about-inner">
        <div className="v2-about-grid">
          <div className="v2-about-side" data-reveal>
            <p className="v2-eyebrow"><span>(01)</span>{ABOUT_INTRO.label}</p>
            <Link to={ABOUT_INTRO.link.to} className="v2-link">{ABOUT_INTRO.link.label} <SIcon name="arrow" /></Link>
          </div>
          <h2 className="v2-statement" aria-label={`${ABOUT_INTRO.lead} ${ABOUT_INTRO.text}`}>
            <span aria-hidden="true">{words(ABOUT_INTRO.lead, "v2-w-lead")}{words(ABOUT_INTRO.text, "v2-w-rest")}</span>
          </h2>
        </div>
        <dl className="v2-metrics">
          {STATS.map((s, i) => (
            <div key={s.label} className="v2-metric">
              <dt className="v2-metric-label">{s.label}</dt>
              <dd className="v2-metric-num"><span data-to={s.value}>{s.value.toLocaleString("en-IN")}</span>{s.suffix}</dd>
              <span className="v2-metric-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ───────── Products bento ───────── */

function Products() {
  const [agri, ...rest] = TOP_CATEGORIES;
  const area = ["v2-p-nuts", "v2-p-textile", "v2-p-pharma"];
  return (
    <section className="v2-section" id="products">
      <Head title="Four export categories, *one supplier.*" text="From Indian farms and factories to your port, with one team handling the order end to end." />
      <div className="v2-bento v2-bento-products v2-prod-grid">
        <Link to={agri.path} className="v2-cell v2-tile v2-p-agri" data-reveal>
          <img src={agri.image} alt="" loading="lazy" />
          <span className="v2-tile-index" aria-hidden="true">01</span>
          <div className="v2-tile-body">
            <span className="v2-tag">{agri.count} {agri.countLabel}</span>
            <h3>{agri.title}</h3>
            <p>{agri.description}</p>
            <ul className="v2-chips">{agri.children?.map((c) => <li key={c.path}>{c.title}</li>)}</ul>
          </div>
          <SIcon name="arrow-ur" className="v2-tile-arrow" />
        </Link>
        {rest.map((c, i) => (
          <Link key={c.slug} to={c.path} className={`v2-cell v2-tile ${area[i]}`} data-reveal>
            <img src={c.image} alt="" loading="lazy" />
            <span className="v2-tile-index" aria-hidden="true">0{i + 2}</span>
            <div className="v2-tile-body">
              <span className="v2-tag">{c.count} {c.countLabel}</span>
              <h3>{c.title}</h3>
              <p>{c.summary}</p>
            </div>
            <SIcon name="arrow-ur" className="v2-tile-arrow" />
          </Link>
        ))}
        <div className="v2-cell v2-sky v2-p-mix" data-reveal>
          <h3>Combine categories in a single order.</h3>
          <p>One supplier, one team and one set of export documents for everything in your container.</p>
          <Link to="/contact#quote" className="v2-btn v2-btn-light">Request a quote <SIcon name="arrow" /></Link>
        </div>
      </div>
    </section>
  );
}

/* ───────── Farm to container: steps over a sky-to-horizon gradient; the line fills as you scroll ───────── */

function Process() {
  const rail = useRef<HTMLOListElement>(null);
  useGSAP(() => {
    const steps = gsap.utils.toArray<HTMLElement>(".v2-step", rail.current);
    if (prefersReducedMotion()) { steps.forEach((s) => s.classList.add("is-lit")); return; }
    gsap.fromTo(rail.current, { "--fill": 0 }, {
      "--fill": 1, ease: "none",
      scrollTrigger: { trigger: rail.current, start: "top 80%", end: "bottom 55%", scrub: 0.6 },
    });
    steps.forEach((s) => ScrollTrigger.create({ trigger: s, start: "top 72%", toggleClass: "is-lit" }));
  }, { scope: rail });

  return (
    <section className="v2-atmos" id="process">
      <div className="v2-atmos-inner">
        <Head title="From farm *to container.*" text="The same six checkpoints for every consignment, whatever the product." />
        <ol className="v2-rail" ref={rail}>
          {FARM_TO_CONTAINER.map((s, i) => (
            <li key={s.title} className="v2-step">
              <i aria-hidden="true" />
              <span className="v2-step-n">Step {i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── Why us bento ───────── */

const DOCS = ["Commercial invoice", "Packing list", "Certificate of origin", "Phytosanitary certificate", "Customs clearance"];
const TERMS = ["FOB", "CFR", "CIF"];

function WhyUs() {
  const [quality, direct, range, paperwork, freight, network] = WHY_US;
  return (
    <section className="v2-section" id="why">
      <Head title="Why importers *source from us.*" text="What we take off your plate, from farm to port." />
      <div className="v2-bento v2-bento-why">
        <article className="v2-cell v2-ice v2-w-quality" data-reveal>
          <SIcon name="shield" className="v2-cell-icon" />
          <h3>{quality.title}</h3>
          <p>{quality.text}</p>
        </article>
        <article className="v2-cell v2-navy v2-w-direct" data-reveal>
          <SIcon name="leaf" className="v2-cell-icon" />
          <h3>{direct.title}</h3>
          <p>{direct.text}</p>
        </article>
        <article className="v2-cell v2-sky v2-w-paper" data-reveal>
          <h3>{paperwork.title}</h3>
          <p>{paperwork.text}</p>
          <ul className="v2-doclist">{DOCS.map((d) => <li key={d}><SIcon name="file" />{d}</li>)}</ul>
        </article>
        <article className="v2-cell v2-navy v2-w-range" data-reveal>
          <SIcon name="layers" className="v2-cell-icon" />
          <h3>{range.title}</h3>
          <p>{range.text}</p>
        </article>
        <article className="v2-cell v2-navy v2-w-freight" data-reveal>
          <div className="v2-terms">{TERMS.map((t) => <span key={t}>{t}</span>)}</div>
          <h3>{freight.title}</h3>
          <p>{freight.text}</p>
        </article>
        <article className="v2-cell v2-ice v2-w-network" data-reveal>
          <SIcon name="globe" className="v2-cell-icon" />
          <h3>{network.title}</h3>
          <p>{network.text}</p>
        </article>
      </div>
    </section>
  );
}

/* ───────── Certificates: data-driven, ready for the admin panel ───────── */

/* Generated placeholder artwork (A4 portrait), clearly watermarked SAMPLE. Two looks: a patterned side band, or a large arc. */
function SampleArt({ c }: { c: SampleCertificate }) {
  const id = c.name.replace(/\W/g, "");
  return (
    <svg viewBox="0 0 210 297" className="v2-cert-art" role="img" aria-label={`Sample ${c.name} certificate (placeholder)`}>
      <defs>
        <pattern id={`p${id}`} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.6" fill="#fff" opacity="0.35" />
        </pattern>
      </defs>
      <rect width="210" height="297" fill="#fff" />
      {c.style === "band" ? (
        <>
          <path d="M0 0H34C22 70 42 150 26 220C18 255 30 280 34 297H0Z" fill={c.accent} />
          <path d="M0 0H34C22 70 42 150 26 220C18 255 30 280 34 297H0Z" fill={`url(#p${id})`} />
        </>
      ) : (
        <>
          <circle cx="128" cy="150" r="118" fill={c.accent} opacity="0.22" />
          <path d="M22 40A118 118 0 0 0 40 262" fill="none" stroke={c.accent} strokeWidth="22" />
        </>
      )}
      <g textAnchor="middle" fontFamily="Georgia, serif" fill="#1d2433">
        <circle cx="122" cy="36" r="14" fill="none" stroke={c.accent} strokeWidth="2.5" />
        <text x="122" y="40" fontSize="10" fontWeight="700" fill={c.accent} fontFamily="Arial, sans-serif">✓</text>
        <text x="122" y="70" fontSize="11" fontStyle="italic" fontWeight="700">{c.title.length > 30 ? c.title.slice(0, 28) + "…" : c.title}</text>
        <text x="122" y="84" fontSize="5">This is to certify that</text>
        <text x="122" y="98" fontSize="8" fontWeight="700">PRATIBHASHYAM EXPORTS</text>
        <text x="122" y="106" fontSize="4.5">Khamla Road, Nagpur, Maharashtra, India</text>
        <text x="122" y="122" fontSize="5">has been assessed and found to comply with</text>
        <text x="122" y="138" fontSize="10" fontWeight="700" fontFamily="Arial, sans-serif">{c.name}</text>
        <text x="122" y="148" fontSize="5.5">{c.scope}</text>
        <g fontSize="4.2" fill="#3a4357">
          <text x="122" y="164">For the following scope of activities:</text>
          <text x="122" y="172" fontWeight="700" fill="#1d2433">EXPORT OF AGRICULTURAL PRODUCTS,</text>
          <text x="122" y="178" fontWeight="700" fill="#1d2433">TEXTILES AND PHARMACEUTICALS</text>
          <text x="100" y="190" textAnchor="end">Date of issue: 01 Jan 2025</text>
          <text x="144" y="190" textAnchor="start">Valid until: 31 Dec 2027</text>
          <text x="122" y="198">Issued by: Sample Certification Body Pvt. Ltd.</text>
        </g>
        <text x="122" y="212" fontSize="4.5" fontWeight="700">Certificate No. SAMPLE-0000-0000</text>
        <text x="122" y="276" fontSize="3.2" fill="#6b7385">This is a sample placeholder and not a valid certificate.</text>
        <path d="M150 246c6-8 10 4 16-3s8 2 14-2" fill="none" stroke="#1d2433" strokeWidth="1" />
        <line x1="146" y1="252" x2="190" y2="252" stroke="#9aa3b2" strokeWidth="0.6" />
        <text x="168" y="258" fontSize="4">Authorised signatory</text>
        <circle cx="76" cy="250" r="12" fill="none" stroke={c.accent} strokeWidth="1.5" opacity="0.7" />
        <circle cx="76" cy="250" r="8" fill="none" stroke={c.accent} strokeWidth="0.8" opacity="0.7" />
      </g>
      {/* Border: outer accent rule with a fine inner line */}
      <rect x="5" y="5" width="200" height="287" fill="none" stroke={c.accent} strokeWidth="2.2" />
      <rect x="9" y="9" width="192" height="279" fill="none" stroke={c.accent} strokeWidth="0.6" opacity="0.7" />
      <text x="118" y="170" textAnchor="middle" fontSize="34" fontWeight="800" fontFamily="Arial, sans-serif" fill="#1d2433" opacity="0.07" transform="rotate(-30 118 170)">SAMPLE</text>
    </svg>
  );
}

/* Infinite, auto-scrolling strip that people can also scroll or drag by hand. The list is rendered twice;
   when the scroll passes the first copy it jumps back by exactly one copy, so the loop never shows a seam. */
function CertCarousel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let paused = false, raf = 0, last = performance.now();
    const auto = !prefersReducedMotion();
    // Position kept as a float: per-frame steps are under 1px, which scrollLeft alone would round away
    let pos = 1;
    const tick = (t: number) => {
      const dt = Math.min(t - last, 100); last = t;
      if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft; // the person scrolled by hand
      if (auto && !paused) pos += dt * 0.045; // ~45px per second
      const half = el.scrollWidth / 2;
      if (pos >= half) pos -= half; else if (pos <= 0) pos += half;
      el.scrollLeft = pos;
      raf = requestAnimationFrame(tick);
    };
    el.scrollLeft = 1;
    raf = requestAnimationFrame(tick);
    const pause = () => { paused = true; }, resume = () => { paused = false; };
    // Drag to scroll with a mouse
    let dragX: number | null = null, startLeft = 0;
    const down = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; dragX = e.clientX; startLeft = el.scrollLeft; el.classList.add("is-dragging"); };
    const move = (e: PointerEvent) => { if (dragX !== null) el.scrollLeft = startLeft - (e.clientX - dragX); };
    const up = () => { dragX = null; el.classList.remove("is-dragging"); };
    el.addEventListener("pointerenter", pause); el.addEventListener("pointerleave", resume);
    el.addEventListener("focusin", pause); el.addEventListener("focusout", resume);
    el.addEventListener("pointerdown", down); window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", pause); el.removeEventListener("pointerleave", resume);
      el.removeEventListener("focusin", pause); el.removeEventListener("focusout", resume);
      el.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up);
    };
  }, []);
  return (
    <div className="v2-cert-stage">
      <div className="v2-cert-strip" ref={ref} tabIndex={0} aria-label="Certificates, scrollable">
        <ul className="v2-cert-track">{children}</ul>
        <ul className="v2-cert-track" aria-hidden="true">{children}</ul>
      </div>
    </div>
  );
}

function Certificates() {
  const real = CERTIFICATES.length > 0;
  return (
    <section className="v2-section v2-certs" id="certificates">
      <Head title="Certifications *& registrations.*" text="The licences and certificates we hold to export from India." />
      <CertCarousel>
        {real
          ? CERTIFICATES.map((c) => (
            <li key={c.name} className="v2-cert-item">
              <figure className="v2-cert-paper">
                <span className="v2-cert-badge">Certified</span>
                {c.image ? <img src={c.image} alt={`${c.name} certificate`} loading="lazy" draggable={false} /> : <SIcon name="shield" />}
              </figure>
              <h3>{c.name}</h3>
              <p>{c.issuer}</p>
            </li>
          ))
          : SAMPLE_CERTIFICATES.map((c) => (
            <li key={c.name} className="v2-cert-item">
              <figure className="v2-cert-paper">
                <span className="v2-cert-badge is-sample">Sample</span>
                <SampleArt c={c} />
              </figure>
              <h3>{c.name}</h3>
              <p>{c.scope}</p>
            </li>
          ))}
      </CertCarousel>
    </section>
  );
}

/* ───────── Meet our directors: clean columns on ice; slides when they don't all fit ───────── */

/** Leadership carousel. Also used on the About page (with its own section number). */
export function Directors({ index = 6 }: { index?: number }) {
  const track = useRef<HTMLDivElement>(null);
  const [first, setFirst] = useState(0);
  const [edge, setEdge] = useState({ prev: false, next: false });
  const n = DIRECTORS.length;

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const update = () => {
      const step = (t.children[1] as HTMLElement).offsetLeft - (t.children[0] as HTMLElement).offsetLeft;
      setFirst(Math.round(t.scrollLeft / step));
      setEdge({ prev: t.scrollLeft > 2, next: t.scrollLeft < t.scrollWidth - t.clientWidth - 2 });
    };
    update();
    t.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { t.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  const go = (dir: 1 | -1) => {
    const t = track.current;
    const card = t?.children[Math.max(0, Math.min(n - 1, first + dir))] as HTMLElement | undefined;
    if (!t || !card) return;
    t.scrollTo({ left: card.offsetLeft - t.offsetLeft, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <section className="v2-people" id="directors" aria-roledescription="carousel" aria-label="Meet our directors">
      <div className="v2-people-inner">
        <header className="v2-people-head" data-reveal>
          <p className="v2-eyebrow v2-eyebrow-ink"><span>({String(index).padStart(2, "0")})</span>Leadership</p>
          <h2>The people behind every shipment. <span>Four directors oversee the whole export cycle themselves, from sourcing at the farm to the sealed container.</span></h2>
        </header>

        <div className="v2-people-track" ref={track} tabIndex={0} aria-label="Directors"
          onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}>
          {DIRECTORS.map((d, i) => (
            <article key={d.name} className="v2-person" aria-roledescription="slide" aria-label={`${i + 1} of ${n}: ${d.name}`}>
              <Link to={d.profile} className="v2-pcard" aria-label={`${d.name}, ${d.role}. View profile`}>
                <div className="v2-pcard-face">
                  <img src={d.cutout} alt="" loading="lazy" />
                  <div className="v2-pcard-id"><h3>{d.name}</h3><p>{d.role}</p></div>
                </div>
                <div className="v2-pcard-back" aria-hidden="true">
                  <div className="v2-pcard-id"><h3>{d.name}</h3><p>{d.role}</p></div>
                  <p className="v2-pcard-brief">{d.text}</p>
                </div>
              </Link>
              <Link to={d.profile} className="v2-pcard-btn" tabIndex={-1} aria-hidden="true">View profile <SIcon name="arrow" /></Link>
            </article>
          ))}
        </div>

        <div className="v2-people-bar" data-reveal>
          <p>Four directors, one commitment.<br />Quality exports, delivered on time.</p>
          <div className="v2-people-ctrl">
            {(edge.prev || edge.next) && <>
              <button className="v2-round" onClick={() => go(-1)} disabled={!edge.prev} aria-label="Previous director"><SIcon name="arrow" className="flip" /></button>
              <button className="v2-round" onClick={() => go(1)} disabled={!edge.next} aria-label="Next director"><SIcon name="arrow" /></button>
            </>}
            <Link to="/contact#quote" className="v2-people-cta">Talk to our team <SIcon name="arrow" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Global presence ───────── */

/** "Where we operate" map. Also used on the About page. */
export function Presence() {
  return (
    <section className="v2-section v2-presence" id="presence">
      <header className="v2-head v2-head-center" data-reveal>
        <h2>Where <em className="v2-hl">we operate.</em></h2>
        <p>Head office in Nagpur, India, and an office in Dubai, UAE.</p>
      </header>
      <div data-reveal><WorldMap pins={PRESENCE} /></div>
    </section>
  );
}
