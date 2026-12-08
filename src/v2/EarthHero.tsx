/* Homepage hero: the Blender Earth (real-time three.js) under an editorial layer ported from the 21st.dev
   "Elias" author hero: giant masked name set letter by letter, a mirrored navbar with rolling labels and
   written-in intro lines. Dark theme throughout. Static once revealed: nothing follows the cursor; only the
   background bends and the Earth animate on their own. */

import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LazyMotion, domAnimation, m, useReducedMotion, type Transition } from "motion/react";
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import { COMPANY } from "./content";
import { NAV } from "./ui";
import { createEarthScene } from "./earth/EarthScene";
import ColorBends from "./backgrounds/ColorBends";
import "./hero.css";

/* ───────── Content (editable) ───────── */

const NAME = { first: "Pratibha", last: "Shyam" };
const NAV_STATUS = { label: "Shipping worldwide", detail: "Nagpur, IN" };
const NAV_CTA = { label: "Get a quote", to: "/contact#quote" };
const INTRO = {
  roles: ["Agro", "Textiles", "Pharma"],
  headline: ["From Indian farms", "to ports across the world."],
  description: "Sourcing, inspection, paperwork and freight handled in-house, so importers deal with one team from enquiry to delivery.",
  cta: { label: "Explore products", to: "/products" },
};

/* Background behind the Earth: React Bits <ColorBends />, in the site's navy/cyan, kept dim so the planet leads. */
const BENDS = {
  colors: ["#1a2f4a", "#2b4f63", "#363a5e"],
  rotation: 90, speed: 0.27, scale: 1, frequency: 1, warpStrength: 0.945,
  noise: 0.07, iterations: 1, intensity: 0.85, bandWidth: 3.5, autoRotate: -3,
};
const BENDS_STILL = { ...BENDS, speed: 0, autoRotate: 0 };

/* ───────── Motion (values from the Elias block) ───────── */

const EASE = [0.16, 1, 0.3, 1] as const;
const MOTION = {
  delays: { nav: 0, first: 0.1, last: 0.25, earth: 0.3, intro: 0.8, links: 1.15 },
  letterStagger: 0.055,
  fontTimeout: 1.2,
};
// Each line is wiped in from the top as it settles, like a line being written onto the page
const WRITTEN = {
  hidden: { opacity: 0, transform: "translateY(0.45em)", clipPath: "inset(0% 0% 100% 0%)" },
  shown: { opacity: 1, transform: "translateY(0em)", clipPath: "inset(-20% -5% -35% -5%)" },
};
const reveal = (reduce: boolean | null, delay: number, duration = 1): Transition =>
  reduce ? { duration: 0 } : { delay, duration, ease: EASE };

/* ───────── Pieces ───────── */

function InkButton({ label, to, icon = "right" }: { label: string; to: string; icon?: "right" | "up-right" }) {
  const Arrow = icon === "up-right" ? ArrowUpRightIcon : ArrowRightIcon;
  return (
    <Link to={to} className={`ph-cta${icon === "up-right" ? " ph-cta-diagonal" : ""}`}>
      <span className="ph-cta-label">{label}</span>
      <span aria-hidden className="ph-cta-mark">
        <Arrow className="ph-cta-arrow ph-cta-arrow-out" strokeWidth={2} />
        <Arrow className="ph-cta-arrow ph-cta-arrow-in" strokeWidth={2} />
      </span>
    </Link>
  );
}

/** Splitting a word into letters drops the font's kerning, so each pair's kerning is measured and given back as a margin. */
const measureKerning = (el: HTMLElement, text: string) => {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return [];
  const style = getComputedStyle(el);
  const shown = style.textTransform === "uppercase" ? text.toUpperCase() : text;
  ctx.font = `${style.fontWeight} 100px ${style.fontFamily}`;
  const w = (v: string) => ctx.measureText(v).width;
  return [...shown].map((l, i) => (shown[i + 1] ? (w(l + shown[i + 1]) - w(l) - w(shown[i + 1])) / 100 : 0));
};

function MaskedWord({ text, delay, from, reverse = false, started }: { text: string; delay: number; from: "below" | "above"; reverse?: boolean; started: boolean }) {
  const [kerning, setKerning] = useState<number[]>([]);
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const letters = [...text];
  const offset = from === "below" ? "105%" : "-105%";

  useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => { if (active && ref.current) setKerning(measureKerning(ref.current, text)); });
    return () => { active = false; };
  }, [text]);

  return (
    <span ref={ref} aria-hidden className="ph-word">
      {letters.map((letter, i) => {
        const order = reverse ? letters.length - 1 - i : i;
        return (
          <span key={`${letter}-${i}`} className="ph-letter-mask" style={kerning[i] ? { marginRight: `${kerning[i]}em` } : undefined}>
            <m.span
              className="ph-letter"
              initial={{ transform: `translateY(${offset})` }}
              animate={started ? { transform: "translateY(0%)" } : undefined}
              transition={reveal(reduce, delay + order * MOTION.letterStagger, 1.05)}
            >
              {letter}
            </m.span>
          </span>
        );
      })}
    </span>
  );
}

function HeroNavbar({ started }: { started: boolean }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <m.header
      className={`ph-wrap ph-header${open ? " is-open" : ""}`}
      initial={{ opacity: 0, transform: "translateY(-8px)" }}
      animate={started ? { opacity: 1, transform: "translateY(0px)" } : undefined}
      transition={reveal(reduce, MOTION.delays.nav, 0.8)}
    >
      <nav aria-label="Primary" className="ph-nav">
        <Link to="/" className="ph-nav-logo" aria-label={`${COMPANY.shortName}, home`}>{NAME.first + NAME.last.toLowerCase()}</Link>
        <ul id="ph-menu" className="ph-nav-links">
          {NAV.map((n) => (
            <li key={n.to}>
              <Link to={n.to} className="ph-nav-link" onClick={() => setOpen(false)}>
                <span className="ph-roll"><span>{n.label}</span><span aria-hidden>{n.label}</span></span>
              </Link>
            </li>
          ))}
          <li className="ph-nav-menu-cta"><InkButton label={NAV_CTA.label} to={NAV_CTA.to} icon="up-right" /></li>
        </ul>
        <div className="ph-nav-cta"><InkButton label={NAV_CTA.label} to={NAV_CTA.to} icon="up-right" /></div>
        <button type="button" className="ph-nav-toggle" aria-expanded={open} aria-controls="ph-menu"
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
      </nav>
    </m.header>
  );
}

function HeroIntro({ started }: { started: boolean }) {
  const reduce = useReducedMotion();
  const start = MOTION.delays.intro;
  const links = [
    { label: COMPANY.phoneDisplay, href: COMPANY.phoneHref },
    { label: COMPANY.email, href: `mailto:${COMPANY.email}` },
  ];
  return (
    <div className="ph-intro">
      <m.p className="ph-intro-roles" initial={WRITTEN.hidden} animate={started ? WRITTEN.shown : undefined} transition={reveal(reduce, start, 0.9)}>
        {INTRO.roles.map((role, i) => (
          <Fragment key={role}>
            {i > 0 && <span aria-hidden className="ph-accent">/</span>}
            <span>{role}</span>
          </Fragment>
        ))}
      </m.p>

      <p className="ph-intro-headline">
        {INTRO.headline.map((line, i) => (
          <m.span key={line} className="ph-block" initial={WRITTEN.hidden} animate={started ? WRITTEN.shown : undefined} transition={reveal(reduce, start + 0.1 + i * 0.09, 1)}>
            {line}
          </m.span>
        ))}
      </p>

      <m.hr
        className="ph-intro-rule"
        initial={{ transform: "scaleX(0)" }}
        animate={started ? { transform: "scaleX(1)" } : undefined}
        transition={reveal(reduce, start + 0.45, 0.9)}
      />

      <m.p
        className="ph-intro-description"
        initial={{ opacity: 0, transform: "translateY(10px)" }}
        animate={started ? { opacity: 1, transform: "translateY(0px)" } : undefined}
        transition={reveal(reduce, start + 0.55, 0.9)}
      >
        {INTRO.description}
      </m.p>

      <m.div
        className="ph-intro-actions"
        initial={{ opacity: 0, transform: "translateY(10px)" }}
        animate={started ? { opacity: 1, transform: "translateY(0px)" } : undefined}
        transition={reveal(reduce, MOTION.delays.links, 0.8)}
      >
        <InkButton label={INTRO.cta.label} to={INTRO.cta.to} />
        <ul className="ph-links" aria-label="Contact">
          {links.map((l, i) => (
            <Fragment key={l.href}>
              {i > 0 && <li aria-hidden className="ph-accent">/</li>}
              <li><a href={l.href} className="ph-nav-link"><span className="ph-roll"><span>{l.label}</span><span aria-hidden>{l.label}</span></span></a></li>
            </Fragment>
          ))}
        </ul>
      </m.div>
    </div>
  );
}

/* ───────── Hero ───────── */

export default function EarthHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const reduce = useReducedMotion();

  // The entrance waits for the display font (never longer than fontTimeout) so the letters rise as themselves
  useEffect(() => {
    let active = true;
    const timeout = new Promise((r) => window.setTimeout(r, MOTION.fontTimeout * 1000));
    Promise.race([document.fonts.ready, timeout]).then(() => active && setStarted(true));
    return () => { active = false; };
  }, []);

  // The Earth: one canvas per mount, fully disposed on unmount (4K textures add up across remounts)
  useEffect(() => {
    const frameParam = Number(new URLSearchParams(window.location.search).get("frame")) || undefined;
    const canvas = document.createElement("canvas");
    canvas.className = "ph-earth-canvas";
    canvas.setAttribute("aria-hidden", "true");
    stageRef.current!.appendChild(canvas);
    let earth: ReturnType<typeof createEarthScene>;
    try {
      earth = createEarthScene(canvas, { animate: !window.matchMedia("(prefers-reduced-motion: reduce)").matches, frame: frameParam, transparent: true });
    } catch (err) {
      console.error("Earth hero disabled:", err);
      canvas.remove();
      return;
    }
    earth.ready.then(() => canvas.classList.add("is-ready"));
    const onResize = () => earth.resize();
    window.addEventListener("resize", onResize);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? earth.start() : earth.stop()));
    io.observe(sectionRef.current!);
    return () => { io.disconnect(); window.removeEventListener("resize", onResize); earth.dispose(); canvas.remove(); };
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <section ref={sectionRef} id="hero" aria-label={COMPANY.shortName} className="ph-hero">
        <div className="ph-bends" aria-hidden>
          <ColorBends {...(reduce ? BENDS_STILL : BENDS)} transparent />
        </div>
        <m.div
          ref={stageRef}
          className="ph-earth"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={started ? { opacity: 1, scale: 1 } : undefined}
          transition={reveal(reduce, MOTION.delays.earth, 1.6)}
        />

        <HeroNavbar started={started} />

        <div className="ph-wrap ph-stage">
          <div className="ph-name-stack">
            <h1 className="ph-name">
              <span className="ph-sr">{COMPANY.shortName}</span>
              <span className="ph-name-first">
                <MaskedWord text={NAME.first} delay={MOTION.delays.first} from="below" started={started} />
              </span>
              <span className="ph-name-last">
                <MaskedWord text={NAME.last} delay={MOTION.delays.last} from="above" reverse started={started} />
              </span>
            </h1>
          </div>

          <HeroIntro started={started} />
        </div>

        <m.p
          className="ph-status"
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : undefined}
          transition={reveal(reduce, MOTION.delays.links + 0.2, 0.8)}
        >
          <span aria-hidden className="ph-status-dot" />
          {NAV_STATUS.label}
          <span aria-hidden className="ph-accent">·</span>
          <span className="ph-ink">{NAV_STATUS.detail}</span>
        </m.p>
      </section>
    </LazyMotion>
  );
}
