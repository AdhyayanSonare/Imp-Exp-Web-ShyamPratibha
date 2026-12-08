/* Homepage hero: the Blender Earth (real-time three.js) under an editorial layer ported from the 21st.dev
   "Elias" author hero: giant masked name set letter by letter, a mirrored navbar with rolling labels,
   an ink cursor, written-in intro lines, cursor-depth parallax and an outline spotlight over the name.
   Dark theme throughout; the Earth drifts a little with the cursor. */

import { Fragment, useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Link } from "react-router-dom";
import {
  LazyMotion, domAnimation, m, animate, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform,
  type MotionStyle, type Transition,
} from "motion/react";
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import { COMPANY } from "./content";
import { NAV } from "./ui";
import { createEarthScene } from "./earth/EarthScene";
import ColorBends from "./backgrounds/ColorBends";
import "./hero.css";

/* ───────── Content (editable) ───────── */

const NAME = { first: "Pratibha", last: "shyam" };
const NAV_LEFT = NAV.slice(0, 3);
const NAV_RIGHT = NAV.slice(3);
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
  colors: ["#0d3b7a", "#227ba9", "#4b3fb8"],
  rotation: 90, speed: 0.27, scale: 1, frequency: 1, warpStrength: 0.945, mouseInfluence: 0.45,
  noise: 0.07, parallax: 0.5, iterations: 1, intensity: 1.2, bandWidth: 3.5, autoRotate: -3,
};
const BENDS_STILL = { ...BENDS, speed: 0, autoRotate: 0, mouseInfluence: 0, parallax: 0 };

/* ───────── Motion (values from the Elias block) ───────── */

const EASE = [0.16, 1, 0.3, 1] as const;
const MOTION = {
  delays: { nav: 0, first: 0.1, last: 0.25, earth: 0.3, intro: 0.8, links: 1.15 },
  letterStagger: 0.055,
  depth: { earth: 14, first: 6, last: 9 },
  spotlight: { radius: 145, readyAfter: 2.1 },
  cursor: { dot: 10, ring: 44 },
  fontTimeout: 1.2,
};
// Slow and heavy, so the layers ease after the cursor instead of tracking it
const DEPTH_SPRING = { stiffness: 50, damping: 18, mass: 0.9 };
// Quick but soft, so the spotlight glides with the cursor rather than snapping to it
const SPOT_SPRING = { stiffness: 380, damping: 36, mass: 0.6 };
// The ring trails the dot a little
const TRAIL_SPRING = { stiffness: 420, damping: 34, mass: 0.5 };
// Each line is wiped in from the top as it settles, like a line being written onto the page
const WRITTEN = {
  hidden: { opacity: 0, transform: "translateY(0.45em)", clipPath: "inset(0% 0% 100% 0%)" },
  shown: { opacity: 1, transform: "translateY(0em)", clipPath: "inset(-20% -5% -35% -5%)" },
};
const MEDIA = {
  finePointer: "(hover: hover) and (pointer: fine)",
  composition: "(min-width: 1024px)",
};

const reveal = (reduce: boolean | null, delay: number, duration = 1): Transition =>
  reduce ? { duration: 0 } : { delay, duration, ease: EASE };

function useMediaQuery(query: string) {
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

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

/** A dot rimmed in the page colour; over a link it opens into a thin ring that trails it. */
function InkCursor() {
  const [link, setLink] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const visible = useMotionValue(0);
  const trailX = useSpring(x, TRAIL_SPRING);
  const trailY = useSpring(y, TRAIL_SPRING);
  const { dot, ring } = MOTION.cursor;

  useEffect(() => {
    const hero = rootRef.current?.parentElement;
    if (!hero) return;
    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      x.set(e.clientX - r.left);
      y.set(e.clientY - r.top);
      visible.set(1);
      const next = e.target instanceof Element && !!e.target.closest("a, button");
      if (next !== linkRef.current) { linkRef.current = next; setLink(next); }
    };
    const leave = () => visible.set(0);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    return () => { hero.removeEventListener("pointermove", move); hero.removeEventListener("pointerleave", leave); };
  }, [x, y, visible]);

  return (
    <div ref={rootRef} aria-hidden className="ph-cursor">
      <m.div className="ph-cursor-pos" style={{ x: trailX, y: trailY, opacity: visible }}>
        <m.div
          className="ph-cursor-ring"
          style={{ width: ring, height: ring, left: -ring / 2, top: -ring / 2 }}
          initial={{ transform: "scale(0.2)", opacity: 0 }}
          animate={link ? { transform: "scale(1)", opacity: 1 } : { transform: "scale(0.2)", opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        />
      </m.div>
      <m.div className="ph-cursor-pos" style={{ x, y, opacity: visible }}>
        <m.div
          className="ph-cursor-dot"
          style={{ width: dot, height: dot, left: -dot / 2, top: -dot / 2 }}
          animate={{ transform: link ? "scale(0.5)" : "scale(1)" }}
          transition={{ duration: 0.3, ease: EASE }}
        />
      </m.div>
    </div>
  );
}

/* The outline twin of the name, drawn only inside the spotlight. Built from the silhouette, not a stroke. */
const InkFilters = () => (
  <svg width="0" height="0" aria-hidden focusable="false" className="ph-filters">
    <filter id="ph-ink-outline">
      <feMorphology in="SourceAlpha" operator="erode" radius="2" result="inside" />
      <feComposite in="SourceGraphic" in2="inside" operator="out" />
    </filter>
  </svg>
);

function NavItem({ label, to, step, started }: { label: string; to: string; step: number; started: boolean }) {
  const reduce = useReducedMotion();
  return (
    <m.li
      initial={{ opacity: 0, transform: "translateY(8px)" }}
      animate={started ? { opacity: 1, transform: "translateY(0px)" } : undefined}
      transition={reveal(reduce, MOTION.delays.nav + 0.15 + step * 0.08, 0.8)}
    >
      <Link to={to} className="ph-nav-link">
        <span className="ph-roll"><span>{label}</span><span aria-hidden>{label}</span></span>
      </Link>
    </m.li>
  );
}

function HeroNavbar({ started }: { started: boolean }) {
  const reduce = useReducedMotion();
  return (
    <header className="ph-wrap ph-header">
      <nav aria-label="Primary" className="ph-nav">
        <Link to="/" className="ph-nav-logo" aria-label={`${COMPANY.shortName}, home`}>
          <m.span
            className="ph-block"
            initial={{ transform: "translateY(105%)" }}
            animate={started ? { transform: "translateY(0%)" } : undefined}
            transition={reveal(reduce, MOTION.delays.nav, 0.9)}
          >
            {NAME.first + NAME.last}
          </m.span>
        </Link>

        <ul className="ph-nav-left">
          {NAV_LEFT.map((n, i) => <NavItem key={n.to} label={n.label} to={n.to} step={NAV_LEFT.length - 1 - i} started={started} />)}
        </ul>
        <ul className="ph-nav-right">
          {NAV_RIGHT.map((n, i) => <NavItem key={n.to} label={n.label} to={n.to} step={i} started={started} />)}
        </ul>

        <m.div
          className="ph-nav-cta"
          initial={{ opacity: 0, transform: "translateY(8px)" }}
          animate={started ? { opacity: 1, transform: "translateY(0px)" } : undefined}
          transition={reveal(reduce, MOTION.delays.nav + 0.15 + NAV_RIGHT.length * 0.08, 0.8)}
        >
          <InkButton label={NAV_CTA.label} to={NAV_CTA.to} icon="up-right" />
        </m.div>
      </nav>
    </header>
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
  const nameRef = useRef<HTMLDivElement>(null);
  const spotOpenRef = useRef(false);
  const [started, setStarted] = useState(false);
  const [spotReady, setSpotReady] = useState(false);

  const reduce = useReducedMotion();
  const finePointer = useMediaQuery(MEDIA.finePointer);
  const composition = useMediaQuery(MEDIA.composition);
  const depthActive = finePointer && !reduce;
  const spotActive = depthActive && composition && spotReady;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const depthX = useSpring(pointerX, DEPTH_SPRING);
  const depthY = useSpring(pointerY, DEPTH_SPRING);
  const firstX = useTransform(depthX, (v) => v * -MOTION.depth.first);
  const firstY = useTransform(depthY, (v) => v * -MOTION.depth.first * 0.4);
  const lastX = useTransform(depthX, (v) => v * -MOTION.depth.last);
  const lastY = useTransform(depthY, (v) => v * -MOTION.depth.last * 0.3);
  // The Earth drifts with the cursor while the name drifts against it, so the two layers part for depth
  const earthX = useTransform(depthX, (v) => v * MOTION.depth.earth);
  const earthY = useTransform(depthY, (v) => v * MOTION.depth.earth * 0.6);

  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const spotRadius = useMotionValue(0);
  const spotCX = useSpring(spotX, SPOT_SPRING);
  const spotCY = useSpring(spotY, SPOT_SPRING);
  const spotStyle = {
    "--ph-spot-x": useMotionTemplate`${spotCX}px`,
    "--ph-spot-y": useMotionTemplate`${spotCY}px`,
    "--ph-spot-r": useMotionTemplate`${spotRadius}px`,
  } as MotionStyle;

  // The entrance waits for the display font (never longer than fontTimeout) so the letters rise as themselves
  useEffect(() => {
    let active = true;
    const timeout = new Promise((r) => window.setTimeout(r, MOTION.fontTimeout * 1000));
    Promise.race([document.fonts.ready, timeout]).then(() => active && setStarted(true));
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!started) return;
    const t = window.setTimeout(() => setSpotReady(true), MOTION.spotlight.readyAfter * 1000);
    return () => window.clearTimeout(t);
  }, [started]);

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

  const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (!depthActive) return;
    pointerX.set((e.clientX / window.innerWidth) * 2 - 1);
    pointerY.set((e.clientY / window.innerHeight) * 2 - 1);
    if (!spotActive || !nameRef.current) return;
    const r = nameRef.current.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    if (!spotOpenRef.current) {
      spotOpenRef.current = true;
      // Fully closed, it is placed under the cursor first so it opens there instead of gliding over
      if (spotRadius.get() < 1) { spotCX.jump(x); spotCY.jump(y); }
      animate(spotRadius, MOTION.spotlight.radius, { duration: 0.6, ease: EASE });
    }
    spotX.set(x);
    spotY.set(y);
  };

  const onPointerLeave = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
    spotOpenRef.current = false;
    animate(spotRadius, 0, { duration: 0.45, ease: EASE });
  }, [pointerX, pointerY, spotRadius]);

  const cursorActive = finePointer && !reduce;

  return (
    <LazyMotion features={domAnimation} strict>
      <section
        ref={sectionRef}
        id="hero"
        aria-label={COMPANY.shortName}
        className={`ph-hero${cursorActive ? " ph-has-cursor" : ""}`}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <InkFilters />
        <div className="ph-bends" aria-hidden>
          <ColorBends {...(reduce ? BENDS_STILL : BENDS)} transparent />
        </div>
        <m.div
          ref={stageRef}
          className="ph-earth"
          style={{ x: earthX, y: earthY }}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={started ? { opacity: 1, scale: 1 } : undefined}
          transition={reveal(reduce, MOTION.delays.earth, 1.6)}
        />
        {cursorActive && <InkCursor />}

        <HeroNavbar started={started} />

        <div className="ph-wrap ph-stage">
          <m.div ref={nameRef} className="ph-name-stack" style={spotStyle}>
            <div className={`ph-layer${spotActive ? " ph-layer-base" : ""}`}>
              <h1 className="ph-name">
                <span className="ph-sr">{COMPANY.shortName}</span>
                <m.span className="ph-name-first" style={{ x: firstX, y: firstY }}>
                  <MaskedWord text={NAME.first} delay={MOTION.delays.first} from="below" started={started} />
                </m.span>
                <m.span className="ph-name-last" style={{ x: lastX, y: lastY }}>
                  <MaskedWord text={NAME.last} delay={MOTION.delays.last} from="above" reverse started={started} />
                </m.span>
              </h1>
            </div>
            {spotActive && (
              <div aria-hidden className="ph-layer ph-layer-ink">
                <div className="ph-name">
                  <m.span className="ph-name-first ph-ink-first" style={{ x: firstX, y: firstY }}>{NAME.first}</m.span>
                  <m.span className="ph-name-last ph-ink-last" style={{ x: lastX, y: lastY }}>{NAME.last}</m.span>
                </div>
              </div>
            )}
          </m.div>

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
