import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { SiteIconSprite } from "../site/components/SiteIcon";
import { TOP_CATEGORIES } from "../site/data/catalogue";
import { FARM_TO_CONTAINER } from "../site/data/pages";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "../lib/motion";
import { ABOUT_INTRO, CERTIFICATES, COMPANY, DIRECTORS, PRESENCE, QUOTE, STATS, WHY_US } from "./content";
import EarthHero from "./EarthHero";
import { Footer, Hl, QuoteForm, SIcon, WorldMap, useReveal } from "./ui";

export default function Home() {
  const scope = useReveal();
  return (
    <div className="v2" ref={scope}>
      <SiteIconSprite />
      <EarthHero />
      <main id="main">
        <About />
        <Products />
        <Process />
        <WhyUs />
        <Certificates />
        <Directors />
        <Presence />
        <Quote />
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
      <div className="v2-bento v2-bento-products">
        <Link to={agri.path} className="v2-cell v2-tile v2-p-agri" data-reveal>
          <img src={agri.image} alt="" loading="lazy" />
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

function Certificates() {
  if (!CERTIFICATES.length && !import.meta.env.DEV) return null;
  return (
    <section className="v2-section v2-certs" id="certificates">
      <Head title="Certifications *& registrations.*" text="The licences and certificates we hold to export from India." />
      {CERTIFICATES.length ? (
        <ul className="v2-bento v2-cert-grid">
          {CERTIFICATES.map((c) => (
            <li key={c.name} className="v2-cell v2-navy v2-cert" data-reveal>
              {c.image ? <img src={c.image} alt={`${c.name} certificate`} loading="lazy" /> : <SIcon name="shield" className="v2-cell-icon" />}
              <h3>{c.name}</h3>
              <p>{c.issuer}</p>
              {c.href && <a href={c.href} target="_blank" rel="noopener noreferrer" className="v2-link">View <SIcon name="arrow-ur" /></a>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="v2-empty"><SIcon name="shield" />No certificates added yet. Add them in <code>src/v2/content.ts</code> (later, the admin panel). This placeholder only shows in development.</p>
      )}
    </section>
  );
}

/* ───────── Meet our directors: clean columns on ice; slides when they don't all fit ───────── */

function Directors() {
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
          <p className="v2-eyebrow v2-eyebrow-ink"><span>(06)</span>Leadership</p>
          <h2>The people behind every shipment. <span>Four directors oversee the whole export cycle themselves, from sourcing at the farm to the sealed container.</span></h2>
        </header>

        <div className="v2-people-track" ref={track} tabIndex={0} aria-label="Directors"
          onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}>
          {DIRECTORS.map((d, i) => (
            <article key={d.name} className={`v2-person${d.profile ? " has-profile" : ""}`} aria-roledescription="slide" aria-label={`${i + 1} of ${n}: ${d.name}`}>
              <div className="v2-person-photo"><img src={d.photo} alt={`Portrait of ${d.name}`} loading="lazy" /></div>
              <h3 className="v2-person-name">
                {d.profile ? <Link to={d.profile} className="v2-person-link">{d.name}</Link> : d.name}
              </h3>
              <p className="v2-person-role">{d.role}</p>
              <p className="v2-person-text">{d.text}</p>
              {d.profile && <span className="v2-link v2-person-more" aria-hidden="true">View profile <SIcon name="arrow" /></span>}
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

function Presence() {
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

/* ───────── Quote: sky-to-horizon band with an ice form card ───────── */

function Quote() {
  return (
    <section className="v2-atmos v2-atmos-quote" id="quote">
      <div className="v2-atmos-inner v2-quote">
        <div className="v2-quote-copy" data-reveal>
          <h2><Hl t={QUOTE.title} /></h2>
          <p className="v2-lede">{QUOTE.text}</p>
          <ul className="v2-checks">{QUOTE.points.map((p) => <li key={p}><SIcon name="check" />{p}</li>)}</ul>
          <div className="v2-direct">
            <a href={COMPANY.phoneHref}><SIcon name="phone" />{COMPANY.phoneDisplay}</a>
            <a href={`mailto:${COMPANY.email}`}><SIcon name="mail" />{COMPANY.email}</a>
          </div>
        </div>
        <div className="v2-form-card" data-reveal><QuoteForm /></div>
      </div>
    </section>
  );
}
