/* Director profile: editorial page built from PROFILES in content.ts. Same ruled "(01) Label | content"
   rhythm as the homepage About section, so it reads as part of the site rather than a CV dump. */

import { useEffect, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { PROFILES } from "./content";
import { NotFound } from "./pages";
import { SIcon, useReveal } from "./ui";

function Block({ n, label, children }: { n: number; label: string; children: ReactNode }) {
  return (
    <section className="v2-section v2-pf-block">
      <div className="v2-pf-row" data-reveal>
        <p className="v2-eyebrow"><span>({String(n).padStart(2, "0")})</span>{label}</p>
        <div>{children}</div>
      </div>
    </section>
  );
}

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function DirectorProfilePage() {
  const { slug } = useParams();
  const p = PROFILES.find((x) => x.slug === slug);
  const scope = useReveal();
  useEffect(() => { if (p) document.title = `${p.name} | Pratibhashyam Exports`; }, [p]);
  if (!p) return <NotFound />;

  return (
    <div ref={scope} className="v2-pf">
      <section className="v2-section v2-pf-hero">
        <div className="v2-pf-hero-copy" data-reveal>
          <Link to="/#directors" className="v2-pf-back"><SIcon name="arrow" className="flip" /> Leadership</Link>
          <h1>{p.name}</h1>
          <p className="v2-pf-title">{p.title}</p>
          <p className="v2-lede">{p.summary}</p>
          <ul className="v2-pf-links">
            {p.links.map((l) => <li key={l.href}><a href={l.href} {...external}>{l.label} <SIcon name="arrow-ur" /></a></li>)}
          </ul>
        </div>
        <figure className="v2-pf-photo" data-reveal><img src={p.cutout ?? p.photo} alt={`Portrait of ${p.name}`} /></figure>
      </section>

      {p.highlights.length > 0 && <section className="v2-section v2-pf-block">
        <dl className="v2-stats v2-pf-stats" data-reveal>
          {p.highlights.map((h) => (
            <div key={h.label} className="v2-stat">
              <dt className="v2-stat-label">{h.label}</dt>
              <dd className="v2-stat-num">{h.value}</dd>
            </div>
          ))}
        </dl>
      </section>}

      <Block n={1} label="Biography">
        <div className="v2-pf-bio">{p.bio.map((t) => <p key={t}>{t}</p>)}</div>
      </Block>

      {(p.current.length > 0 || p.past.length > 0) && <Block n={2} label="Roles">
        <div className="v2-pf-roles">
          <div>
            <h3>Current</h3>
            <ul className="v2-pf-list">{p.current.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
          <div>
            <h3>Previously</h3>
            <ul className="v2-pf-list v2-pf-list-muted">{p.past.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        </div>
      </Block>}

      {p.education.length > 0 && <Block n={3} label="Education">
        <ul className="v2-pf-table">
          {p.education.map((e) => (
            <li key={e.degree}><span>{e.year ?? ""}</span><strong>{e.degree}</strong><em>{e.school}</em></li>
          ))}
        </ul>
      </Block>}

      {p.awards.length > 0 && <Block n={4} label="Awards & recognition">
        <ul className="v2-pf-table v2-pf-awards">
          {p.awards.map((a) => <li key={a.name}><span>{a.year}</span><strong>{a.name}</strong></li>)}
        </ul>
      </Block>}

      {(p.deck || p.documents.length > 0) && <Block n={5} label="Profile presentation">
        {p.deck ? (
          <div className="v2-pf-deck">
            <iframe src={p.deck.href} title={p.deck.label} loading="lazy" />
            <a href={p.deck.href} {...external} className="v2-btn v2-btn-ice">Open full presentation <SIcon name="arrow-ur" /></a>
          </div>
        ) : (
          <div className="v2-pf-deck v2-pf-deck-empty">
            <SIcon name="file" />
            <p>The full profile presentation will be published here shortly.</p>
          </div>
        )}
        {p.documents.length > 0 && (
          <ul className="v2-pf-docs">
            {p.documents.map((d) => (
              <li key={d.href}><a href={d.href} {...external}><SIcon name="file" /><span>{d.label}</span><SIcon name="arrow-ur" /></a></li>
            ))}
          </ul>
        )}
      </Block>}
    </div>
  );
}
