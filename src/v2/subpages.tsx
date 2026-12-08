/* V2 subpages: About, Products (+ Agriculture and every category), EXIM Training, Gallery.
   Content comes from the data files (scraped from the live site and cleaned); nothing here states a fact
   that isn't in them. Styles live in pages.css (pg- prefix) so the homepage is untouched. */

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ABOUT, AGRICULTURE_PAGE, COMPANY, EXIM, GALLERY_PAGE, PRODUCTS_PAGE } from "../site/data/pages";
import { AGRI_CATEGORIES, AGRI_TOTAL, CATEGORIES, TOP_CATEGORIES, asset, type Category } from "../site/data/catalogue";
import { DIRECTORS, PRESENCE } from "./content";
import { Hl, PageHero, SIcon, WorldMap, useReveal } from "./ui";
import "./pages.css";

const useTitle = (t: string) => useEffect(() => { document.title = `${t} | Pratibhashyam Exports`; }, [t]);
const pad = (n: number) => String(n).padStart(2, "0");

/** Ruled editorial row: "(01) Label" on the left, content on the right. */
function Row({ n, label, side, children }: { n: number; label: string; side?: ReactNode; children: ReactNode }) {
  return (
    <div className="pg-row" data-reveal>
      <div className="pg-row-side">
        <p className="pg-eyebrow"><span>({pad(n)})</span>{label}</p>
        {side}
      </div>
      <div>{children}</div>
    </div>
  );
}

function Cta({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <section className="pg-wrap pg-section">
      <div className="pg-cta" data-reveal>
        <div>
          <h2><Hl t={title} /></h2>
          <p>{text}</p>
        </div>
        <div className="pg-cta-actions">
          {children ?? <>
            <Link to="/contact#quote" className="v2-btn v2-btn-ice">Request a quote <SIcon name="arrow" /></Link>
            <a href={COMPANY.phoneHref} className="v2-btn v2-btn-ghost"><SIcon name="phone" /> {COMPANY.phoneDisplay}</a>
          </>}
        </div>
      </div>
    </section>
  );
}

/* ═════════════════════════ About ═════════════════════════ */

export function AboutPage() {
  useTitle("About us");
  const scope = useReveal();
  return (
    <div ref={scope}>
      <PageHero title="Rooted in India, *trusted across the world.*" text={ABOUT.heroText} />

      <section className="pg-wrap pg-section">
        <Row n={1} label={ABOUT.story.eyebrow}>
          <h2 className="pg-statement">{ABOUT.story.title} <span className="pg-dim">Reliable sourcing, honest dealing and consistent quality.</span></h2>
          <div className="pg-body" style={{ marginTop: 32 }}>{ABOUT.story.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        </Row>
        <div className="pg-story-photos" data-reveal>
          <figure className="pg-photo"><img src={asset("ops-loading.jpg")} alt="Bagged cargo being loaded into a shipping container" loading="lazy" /><figcaption>Container loading</figcaption></figure>
          <figure className="pg-photo"><img src={asset("ops-port-team.jpg")} alt="The Pratibhashyam team at the port" loading="lazy" /><figcaption>Our team at the port</figcaption></figure>
        </div>
      </section>

      <section className="pg-wrap pg-section-tight">
        <div className="pg-purpose">
          <article data-reveal><p className="pg-eyebrow">Our vision</p><blockquote>{ABOUT.vision}</blockquote></article>
          <article data-reveal><p className="pg-eyebrow">Our mission</p><blockquote>{ABOUT.mission}</blockquote></article>
        </div>
      </section>

      <section className="pg-wrap pg-section">
        <Row n={2} label="How we work">
          <h2 className="pg-statement">Five stages, one team. <span className="pg-dim">Every consignment passes through the same checkpoints before it leaves India.</span></h2>
        </Row>
        <ol className="pg-steps" style={{ marginTop: "clamp(40px, 5vw, 64px)" }} data-reveal>
          {ABOUT.operations.map((s) => (
            <li key={s.n} className="pg-step"><span>{s.n}</span><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </section>

      <section className="pg-wrap pg-section-tight">
        <Row n={3} label="Our commitments">
          <div className="pg-metrics pg-metrics-2">
            {ABOUT.pillars.map((p, i) => (
              <div key={p.title} className="pg-metric">
                <span className="pg-metric-index">{pad(i + 1)}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </Row>
      </section>

      <section className="pg-wrap pg-section">
        <Row n={4} label="Who we serve">
          <h2 className="pg-statement">Two kinds of partners. <span className="pg-dim">A dependable supplier for importers, and a route into export markets for Indian producers.</span></h2>
        </Row>
        <div className="pg-audiences" style={{ marginTop: "clamp(40px, 5vw, 64px)" }}>
          {ABOUT.audiences.map((a) => (
            <article key={a.title} className="pg-audience" data-reveal>
              <figure className="pg-photo"><img src={a.image} alt="" loading="lazy" /></figure>
              <div><h3>{a.title}</h3><p>{a.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="pg-ice">
        <div className="pg-wrap pg-section">
          <Row n={5} label="Leadership">
            <h2 className="pg-statement">{ABOUT.leadershipIntro.split(":")[0]}. <span className="pg-dim">Each director oversees a part of the export cycle personally, so buyers always know who is responsible.</span></h2>
          </Row>
          <div className="pg-team">
            {DIRECTORS.map((d) => (
              <article key={d.name} className="pg-person" data-reveal>
                <div className="pg-person-photo"><img src={d.photo} alt={`Portrait of ${d.name}`} loading="lazy" /></div>
                <h3>{d.profile ? <Link to={d.profile}>{d.name}</Link> : d.name}</h3>
                <p className="pg-person-role">{d.role}</p>
                <p className="pg-person-text">{d.text}</p>
                {d.profile && <span className="v2-link" aria-hidden="true">View profile <SIcon name="arrow" /></span>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-wrap pg-section">
        <Row n={6} label="Where we operate">
          <h2 className="pg-statement">Two offices, <span className="pg-dim">and an international network of buyers, distributors and partners.</span></h2>
        </Row>
        <div className="pg-presence" style={{ marginTop: "clamp(40px, 5vw, 64px)" }}>
          <div className="pg-presence-map" data-reveal><WorldMap pins={PRESENCE} /></div>
          <div className="pg-offices">
            <div className="pg-office" data-reveal><SIcon name="pin" /><h3>Nagpur, India</h3><p>Head office. {COMPANY.address}</p></div>
            <div className="pg-office" data-reveal><SIcon name="globe" /><h3>Dubai, UAE</h3><p>Our office in the UAE.</p></div>
          </div>
        </div>
      </section>

    </div>
  );
}

/* ═════════════════════════ Products ═════════════════════════ */

export function ProductsPage() {
  useTitle("Products");
  const scope = useReveal();
  return (
    <div ref={scope}>
      <PageHero title="One supplier, *four export categories.*" text={PRODUCTS_PAGE.heroText} />

      <section className="pg-wrap pg-section">
        <div className="pg-cats">
          {TOP_CATEGORIES.map((c, i) => (
            <article key={c.slug} className="pg-cat">
              <Link to={c.path} className="pg-cat-media" data-reveal aria-label={`View ${c.title}`}>
                <img src={c.image} alt="" loading="lazy" />
              </Link>
              <div data-reveal>
                <span className="pg-cat-num">{pad(i + 1)} / {pad(TOP_CATEGORIES.length)}</span>
                <h2>{c.title}</h2>
                <span className="pg-cat-count">{c.count} {c.countLabel}</span>
                <p className="pg-lead">{c.description}</p>
                {c.children && (
                  <ul className="pg-chips">{c.children.map((k) => <li key={k.path} style={{ padding: 0, border: 0, background: "none" }}><Link to={k.path}>{k.title}</Link></li>)}</ul>
                )}
                <Link to={c.path} className="v2-btn v2-btn-ghost">View {c.title.toLowerCase()} <SIcon name="arrow" /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pg-wrap pg-section">
        <Row n={1} label="Agriculture lines" side={<Link to="/products/agriculture" className="v2-link">All agriculture <SIcon name="arrow" /></Link>}>
          <h2 className="pg-statement">Seven agriculture lines, {AGRI_TOTAL} products. <span className="pg-dim">Jump straight to the range you buy.</span></h2>
        </Row>
        <nav className="pg-index" style={{ marginTop: "clamp(32px, 4vw, 48px)" }} aria-label="Agriculture product lines" data-reveal>
          {AGRI_CATEGORIES.map((c, i) => (
            <Link key={c.slug} to={c.path}>
              <span>{pad(i + 1)}</span><strong>{c.title}</strong><em>{c.lede}</em>
              <i>{c.products.length} products <SIcon name="arrow" /></i>
            </Link>
          ))}
        </nav>
      </section>

      <section className="pg-wrap pg-section-tight">
        <Row n={2} label="Every order">
          <div className="pg-metrics">
            {PRODUCTS_PAGE.capabilities.map((c, i) => (
              <div key={c.title} className="pg-metric"><span className="pg-metric-index">{pad(i + 1)}</span><h3>{c.title}</h3><p>{c.text}</p></div>
            ))}
          </div>
        </Row>
      </section>

    </div>
  );
}

export function AgriculturePage() {
  useTitle("Agriculture");
  const scope = useReveal();
  return (
    <div ref={scope}>
      <CategoryHero image={asset("cat-agri.jpg")} title={AGRICULTURE_PAGE.heroTitle} lede={AGRICULTURE_PAGE.heroText}
        crumbs={[{ label: "Products", to: "/products" }]} current="Agriculture" />
      <section className="pg-wrap pg-section">
        <Row n={1} label="Overview">
          <h2 className="pg-statement">{AGRICULTURE_PAGE.introTitle}. <span className="pg-dim">{AGRICULTURE_PAGE.introText}</span></h2>
        </Row>
      </section>
      <section className="pg-wrap pg-section-tight">
        <div className="pg-cats">
          {AGRI_CATEGORIES.map((c, i) => (
            <article key={c.slug} className="pg-cat">
              <Link to={c.path} className="pg-cat-media" data-reveal aria-label={`View ${c.title}`}><img src={c.heroImage} alt="" loading="lazy" /></Link>
              <div data-reveal>
                <span className="pg-cat-num">{pad(i + 1)} / {pad(AGRI_CATEGORIES.length)}</span>
                <h2>{c.title}</h2>
                <span className="pg-cat-count">{c.products.length} products</span>
                <p className="pg-lead">{c.lede}</p>
                <ul className="pg-chips">{c.groups.map((g) => <li key={g.id}>{g.name}</li>)}</ul>
                <Link to={c.path} className="v2-btn v2-btn-ghost">View {c.shortTitle.toLowerCase()} <SIcon name="arrow" /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function CategoryHero({ image, title, lede, crumbs, current }: { image: string; title: string; lede: string; crumbs: { label: string; to: string }[]; current: string }) {
  return (
    <section className="pg-cat-hero">
      <img src={image} alt="" />
      <div className="pg-wrap">
        <nav className="pg-crumbs" aria-label="Breadcrumb">
          {crumbs.map((c) => <span key={c.to} style={{ display: "contents" }}><Link to={c.to}>{c.label}</Link><SIcon name="chev-r" /></span>)}
          <span aria-current="page">{current}</span>
        </nav>
        <h1>{title}</h1>
        <p className="pg-lead">{lede}</p>
      </div>
    </section>
  );
}

export function CategoryPage({ category: c }: { category: Category }) {
  useTitle(c.title);
  const scope = useReveal();
  const crumbs = [{ label: "Products", to: "/products" }, ...(c.parent ? [{ label: "Agriculture", to: "/products/agriculture" }] : [])];
  const related = c.related.map((s) => CATEGORIES.find((x) => x.slug === s)).filter(Boolean) as Category[];
  const [lead, ...body] = c.body;
  return (
    <div ref={scope} key={c.slug}>
      <CategoryHero image={c.heroImage} title={c.title} lede={c.lede} crumbs={crumbs} current={c.shortTitle} />

      <section className="pg-wrap pg-section-tight">
        <div className="pg-metrics" style={{ ["--cols" as string]: c.highlights.length }} data-reveal>
          {c.highlights.map((h, i) => (
            <div key={h.label} className="pg-metric"><span className="pg-metric-index">{pad(i + 1)}</span><span className="pg-metric-num">{h.value}</span><span className="pg-metric-label">{h.label}</span></div>
          ))}
        </div>
      </section>

      <section className="pg-wrap pg-section">
        <Row n={1} label="Overview">
          <h2 className="pg-statement">{c.featureTitle}. <span className="pg-dim">{c.featureText}</span></h2>
          <div className="pg-body" style={{ marginTop: 32 }}>{[lead, ...body].map((p) => <p key={p}>{p}</p>)}</div>
        </Row>
      </section>

      <section className="pg-wrap pg-section-tight">
        <Row n={2} label="The range">
          {c.groups.map((g) => {
            const items = c.products.filter((p) => p.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="pg-group">
                <div className="pg-group-head" data-reveal><h3>{g.name}</h3><p>{g.note} · {items.length}</p></div>
                <ul className="pg-products">
                  {items.map((p) => (
                    <li key={p.source} className="pg-product" data-reveal>
                      <div className="pg-product-img"><img src={asset(p.image)} alt={p.name} loading="lazy" /></div>
                      <div><h4>{p.name}</h4>{p.detail && <p>{p.detail}</p>}</div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </Row>
      </section>


      {related.length > 0 && (
        <section className="pg-wrap pg-section-tight" style={{ paddingBottom: "clamp(56px, 7vw, 104px)" }}>
          <Row n={3} label="Often combined with">
            <div className="pg-related">
              {related.map((r) => (
                <Link key={r.slug} to={r.path} data-reveal><img src={r.heroImage} alt="" loading="lazy" /><span>{r.shortTitle} <SIcon name="arrow-ur" /></span></Link>
              ))}
            </div>
          </Row>
        </section>
      )}
    </div>
  );
}

/* ═════════════════════════ EXIM Training ═════════════════════════ */

export function EximPage() {
  useTitle("EXIM Training");
  const scope = useReveal();
  return (
    <div ref={scope}>
      <PageHero title="Learn to export *from people who export.*" text={EXIM.heroText}>
        <div className="v2-hero-actions">
          <a href={COMPANY.phoneHref} className="v2-btn v2-btn-ice"><SIcon name="phone" /> Book a free demo session</a>
          <a href="#curriculum" className="v2-btn v2-btn-ghost">See the curriculum</a>
        </div>
      </PageHero>

      <section className="pg-wrap pg-section-tight">
        <div className="pg-metrics" data-reveal>
          {EXIM.facts.map((f, i) => (
            <div key={f.label} className="pg-metric"><span className="pg-metric-index">{pad(i + 1)}</span><span className="pg-metric-num">{f.value}</span><span className="pg-metric-label">{f.label}</span></div>
          ))}
        </div>
      </section>

      <section className="pg-wrap pg-section">
        <Row n={1} label="What we offer">
          <h2 className="pg-statement">Training, documents and advice. <span className="pg-dim">Run by a working export business, so everything is taught from live consignments and real paperwork.</span></h2>
        </Row>
        <div className="pg-services" style={{ marginTop: "clamp(40px, 5vw, 64px)" }}>
          {EXIM.services.map((s) => (
            <article key={s.title} className="pg-service" data-reveal><SIcon name={s.icon as "cap" | "file" | "globe"} /><h3>{s.title}</h3><p>{s.text}</p></article>
          ))}
        </div>
      </section>

      <section className="pg-ice">
        <div className="pg-wrap pg-section">
          <Row n={2} label="Is it for you?">
            <h2 className="pg-statement">No experience needed. <span className="pg-dim">The programme starts from the basics and builds up to a working export–import business.</span></h2>
            <div className="pg-fit" style={{ marginTop: "clamp(36px, 4vw, 56px)" }}>
              <div><h3>Designed for</h3><ul className="pg-chips">{EXIM.audience.map((a) => <li key={a}>{a}</li>)}</ul></div>
              <div><h3>You'll be able to</h3><ul className="pg-outcomes">{EXIM.outcomes.map((o) => <li key={o}><SIcon name="check" />{o}</li>)}</ul></div>
            </div>
          </Row>
        </div>
      </section>

      <section className="pg-wrap pg-section" id="curriculum">
        <Row n={3} label="Curriculum">
          <h2 className="pg-statement">{EXIM.curriculum.length} modules in six phases. <span className="pg-dim">Open any module to see what it covers. The final module is a complete export deal, run as your practical project.</span></h2>
        </Row>
        <div className="pg-phases" style={{ marginTop: "clamp(40px, 5vw, 64px)" }}>
          {EXIM.phases.map((ph, i) => (
            <div key={ph.title} className="pg-phase" data-reveal>
              <div className="pg-phase-head"><span>Phase {pad(i + 1)} · Modules {ph.range[0]}–{ph.range[1]}</span><h3>{ph.title}</h3></div>
              <div className="pg-modules">
                {EXIM.curriculum.slice(ph.range[0] - 1, ph.range[1]).map((m, k) => (
                  <details key={m.title} className="pg-module">
                    <summary><span>{pad(ph.range[0] + k)}</span><strong>{m.title}</strong><SIcon name="plus" /></summary>
                    <p>{m.text}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pg-wrap pg-section-tight">
        <Row n={4} label="Questions">
          <div className="pg-faq">
            {EXIM.faqs.map((f) => (
              <details key={f.q}><summary>{f.q}<SIcon name="plus" /></summary><p>{f.a}</p></details>
            ))}
          </div>
        </Row>
      </section>

      <Cta title="Start with a *free demo session.*" text="Meet our director, understand the course in detail and get current batch timings, then decide.">
        <a href={COMPANY.phoneHref} className="v2-btn v2-btn-ice"><SIcon name="phone" /> {COMPANY.phoneDisplay}</a>
        <a href={`mailto:${COMPANY.email}?subject=EXIM%20Training%20enquiry`} className="v2-btn v2-btn-ghost"><SIcon name="mail" /> Email us</a>
      </Cta>
    </div>
  );
}

/* ═════════════════════════ Gallery ═════════════════════════ */

export function GalleryPage() {
  useTitle("Gallery");
  const scope = useReveal();
  const all = useMemo(() => GALLERY_PAGE.groups.flatMap((g) => g.images.map((id) => ({ id, group: g.id, title: g.title, src: asset(`gallery/${id}.jpg`) }))), []);
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? all : all.filter((x) => x.group === filter);
  const [open, setOpen] = useState<number | null>(null);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, step]);

  const cur = open === null ? null : shown[open];
  return (
    <div ref={scope}>
      <PageHero title="Our work, *behind the scenes.*" text={GALLERY_PAGE.heroText} />

      <section className="pg-wrap pg-section">
        <div className="pg-filters" role="group" aria-label="Filter photos">
          <button type="button" className="pg-filter" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All<span>{all.length}</span></button>
          {GALLERY_PAGE.groups.map((g) => (
            <button key={g.id} type="button" className="pg-filter" aria-pressed={filter === g.id} onClick={() => setFilter(g.id)}>{g.title}<span>{g.images.length}</span></button>
          ))}
        </div>
        <div className="pg-masonry">
          {shown.map((x, i) => (
            <button key={x.id} type="button" className="pg-tile" onClick={() => setOpen(i)} aria-label={`Open photo: ${x.title}, ${i + 1} of ${shown.length}`}>
              <img src={x.src} alt="" loading="lazy" /><span>{x.title}</span>
            </button>
          ))}
        </div>
      </section>

      {cur && (
        <div className="pg-lightbox" role="dialog" aria-modal="true" aria-label={`${cur.title}, photo ${open! + 1} of ${shown.length}`} onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}>
          <div className="pg-lightbox-bar"><span>{cur.title} · {open! + 1} / {shown.length}</span><button type="button" className="pg-round" onClick={() => setOpen(null)} aria-label="Close" autoFocus><SIcon name="x" /></button></div>
          <figure onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}><img src={cur.src} alt={cur.title} /></figure>
          <div className="pg-lightbox-nav">
            <button type="button" className="pg-round" onClick={() => step(-1)} aria-label="Previous photo"><SIcon name="arrow" className="flip" /></button>
            <button type="button" className="pg-round" onClick={() => step(1)} aria-label="Next photo"><SIcon name="arrow" /></button>
          </div>
        </div>
      )}

    </div>
  );
}
