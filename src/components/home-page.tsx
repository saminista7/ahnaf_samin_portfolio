"use client";

import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { FormEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/reveal";
import { PhysicsStage, type StageItem } from "@/components/physics-stage";
import { Interactions, smoothScrollTo } from "@/components/interactions";
import { NoteButton, NoteProvider, useNote } from "@/components/note";

/* ============================================================ small pieces */

function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const word = words[index % words.length];
    let delay = deleting ? 45 : 85;
    if (!deleting && text === word) delay = 1800;
    if (deleting && text === "") delay = 250;
    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words]);

  return (
    <span className="typed" aria-label={words.join(", ")}>
      <span aria-hidden="true">{text}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  );
}

/** Hand-drawn marks. Paths use pathLength=1 so CSS can draw them in on scroll. */
function Scribble({ kind, className }: { kind: "underline" | "circle" | "arrow" | "sparks" | "loop"; className?: string }) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    pathLength: 1,
  };
  const svg = (viewBox: string, children: ReactNode) => (
    <svg className={`scrib draw ${className ?? ""}`} viewBox={viewBox} aria-hidden="true">
      {children}
    </svg>
  );
  if (kind === "underline")
    return svg(
      "0 0 300 24",
      <>
        <path {...p} d="M4 16 C 70 6, 150 4, 296 10" />
        <path {...p} strokeWidth={3} d="M30 21 C 110 13, 200 12, 270 16" />
      </>,
    );
  if (kind === "circle")
    return svg("0 0 220 90", <path {...p} d="M150 8 C 60 0, 6 22, 10 48 C 14 78, 120 88, 190 70 C 230 58, 214 18, 130 12" />);
  if (kind === "arrow")
    return svg(
      "0 0 120 80",
      <>
        <path {...p} d="M8 10 C 30 60, 70 66, 108 58" />
        <path {...p} d="M92 44 L 110 58 L 90 70" />
      </>,
    );
  if (kind === "loop")
    return svg(
      "0 0 160 120",
      <>
        <path {...p} d="M10 20 C 60 0, 120 10, 100 50 C 85 80, 40 70, 60 45 C 80 20, 130 60, 140 100" />
        <path {...p} d="M126 92 L 140 104 L 150 86" />
      </>,
    );
  return svg(
    "0 0 80 60",
    <>
      <path {...p} d="M10 50 L 22 18" />
      <path {...p} d="M30 52 L 50 14" />
      <path {...p} d="M44 54 L 70 34" />
    </>,
  );
}

function SelectionBox({ children, boxRef }: { children: ReactNode; boxRef?: React.Ref<HTMLDivElement> }) {
  return (
    <div className="selection" ref={boxRef}>
      {["tl", "tm", "tr", "ml", "mr", "bl", "bm", "br"].map((p) => (
        <span key={p} className={`handle handle-${p}`} aria-hidden="true" />
      ))}
      {children}
    </div>
  );
}

/** Text that runs around a circle and spins. */
function SpinBadge({ text, center }: { text: string; center: ReactNode }) {
  const chars = text.split("");
  return (
    <span className="spin-badge">
      <span className="spin-ring">
        {chars.map((c, i) => (
          <span key={i} style={{ transform: `rotate(${(360 / chars.length) * i}deg)` }}>
            {c}
          </span>
        ))}
      </span>
      <span className="spin-center">{center}</span>
    </span>
  );
}

/** Counts up from zero when scrolled into view. Server HTML holds the final value. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const m = value.match(/^([\d.]+)(.*)$/);
    const el = ref.current;
    if (!m || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = parseFloat(m[1]);
    const decimals = (m[1].split(".")[1] ?? "").length;
    const suffix = m[2];
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // already visible: leave it
    setShown(`0${suffix}`);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (now: number) => {
          const k = Math.min(1, (now - t0) / 1400);
          const eased = 1 - Math.pow(1 - k, 3);
          setShown(`${(target * eased).toFixed(decimals)}${suffix}`);
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{shown}</span>;
}

/** Splits a heading into words that rise one after another as it scrolls in. */
function Words({ text }: { text: string }) {
  return (
    <span className="words">
      {text.split(" ").map((w, i, all) => (
        <span key={i} className="w" style={{ ["--wi" as string]: i }}>
          {w}
          {i < all.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

/* ============================================================ capability visuals */

function CapabilityVisual({ kind }: { kind: string }) {
  if (kind === "routing")
    return (
      <div className="viz viz-routing">
        <div className="viz-node-main">request</div>
        <svg className="viz-lines" viewBox="0 0 300 160" preserveAspectRatio="none" aria-hidden="true">
          <path d="M150 0 C 150 60, 50 60, 50 120" />
          <path d="M150 0 L 150 120" />
          <path d="M150 0 C 150 60, 250 60, 250 120" />
        </svg>
        <div className="viz-row">
          <span className="chip">OpenAI</span>
          <span className="chip chip-dark">Claude</span>
          <span className="chip">Gemini</span>
        </div>
        <div className="viz-foot">
          <span className="dot dot-ok" /> routed by task · fallback armed · streaming
        </div>
      </div>
    );
  if (kind === "citations")
    return (
      <div className="viz viz-cite">
        <p className="viz-q">Which skills does this candidate evidence?</p>
        <p className="viz-a">
          Strong SQL and dashboarding<sup>[1]</sup>, with stakeholder reporting shown in two roles<sup>[2]</sup>.
        </p>
        <div className="viz-sources">
          <span className="chip">[1] cv.pdf · p.2</span>
          <span className="chip">[2] portfolio.docx · §3</span>
        </div>
      </div>
    );
  if (kind === "voice")
    return (
      <div className="viz viz-voice">
        <div className="wave" aria-hidden="true">
          {Array.from({ length: 28 }).map((_, i) => (
            <span key={i} style={{ animationDelay: `${(i % 7) * 0.12}s` }} />
          ))}
        </div>
        <div className="viz-foot">
          <span className="dot dot-live" /> live · LiveKit / WebRTC · avatar on
        </div>
      </div>
    );
  return (
    <div className="viz viz-evals">
      {/* Illustrative only: labels, no invented scores. */}
      {[
        ["Rubric: evidence cited", "scored", 88],
        ["Rubric: tone and safety", "scored", 94],
        ["Fixed regression scenarios", "pass", 100],
      ].map(([label, score, pct]) => (
        <div key={label as string} className="eval-row">
          <div className="eval-top">
            <span>{label}</span>
            <strong>{score}</strong>
          </div>
          <div className="bar">
            <span style={{ ["--w" as string]: `${pct}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Turns every "RAISE-Me" in a sentence into a link to the product. */
function WithRaise({ text }: { text: string }) {
  const parts = text.split("RAISE-Me");
  return (
    <span>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && (
            <a href={profile.raiseme} target="_blank" rel="noreferrer" className="inline-link">
              RAISE-Me
            </a>
          )}
        </span>
      ))}
    </span>
  );
}

/* ============================================================ sections */

function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const contentFade = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);
  const figureY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const openNote = useNote();

  const stickers: StageItem[] = [
    {
      id: "spin",
      w: 140,
      h: 140,
      shape: "circle",
      className: "st-lavender",
      node: <SpinBadge text="AGENTS • RAG • VOICE • EVALS • " center="✦" />,
    },
    { id: "power", w: 210, h: 70, shape: "pill", className: "st-lime", node: <b>7.79% power saved</b> },
    { id: "agents", w: 220, h: 70, shape: "pill", className: "st-pink", node: <b>4 agents · 1 developer</b> },
    {
      id: "horse",
      w: 118,
      h: 118,
      shape: "circle",
      className: "st-white",
      node: (
        <span className="st-horse">
          <b>4×</b>
          <span>Galloping Horse</span>
        </span>
      ),
    },
    { id: "llm", w: 200, h: 60, shape: "pill", className: "st-white", node: <b>3 LLM providers</b>, desktopOnly: true },
  ];

  return (
    <section className="hero" ref={heroRef}>
      <motion.div className="hero-content" ref={contentRef} style={{ y: contentY, opacity: contentFade }}>
        <p className="eyebrow rise" style={{ ["--d" as string]: "0ms" }}>
          {profile.name} · {profile.role} · zero to product-ready
        </p>
        <div className="rise" style={{ ["--d" as string]: "120ms" }}>
          <SelectionBox>
            <h1 className="hero-title">
              I build <br />
              <Typewriter words={profile.typed} />
            </h1>
          </SelectionBox>
        </div>
        <p className="hero-sub rise" style={{ ["--d" as string]: "260ms" }}>
          <WithRaise text={profile.summary} />
        </p>
        <div className="hero-ctas rise" style={{ ["--d" as string]: "380ms" }}>
          <a href="#impact" className="btn btn-lime">
            See the work
          </a>
          <a href={profile.cv} download className="btn btn-ghost">
            <Download size={16} /> Download CV
          </a>
        </div>
      </motion.div>

      <div className="hero-figure" ref={figureRef}>
        <motion.div className="figure-parallax" style={{ y: figureY }}>
          <div className="figure-tilt" data-tilt="10">
        <Image
          src="/images/ahnaf-portrait.png"
          alt="Ahnaf Samin"
          width={640}
          height={736}
          priority
          className="figure-img"
          sizes="(max-width: 720px) 70vw, 400px"
        />
          </div>
        </motion.div>
        <a href={profile.raiseme} target="_blank" rel="noreferrer" className="figure-tag">
          <span className="dot" /> Building RAISE-Me <ArrowUpRight size={14} />
        </a>
      </div>

      <PhysicsStage
        items={stickers}
        obstacles={[contentRef, figureRef]}
        spawn="sides"
        start="load"
        className="hero-stage"
        onItemClick={(id, x, y) => {
          const n = profile.notes[id as keyof typeof profile.notes];
          if (n) openNote(n, x, y);
        }}
      />
      <p className="stage-hint">drag them, or click one to read more</p>
    </section>
  );
}

function Trust() {
  const names = profile.trust;
  return (
    <section className="trust" aria-label="Organisations and journals">
      <p className="trust-label">Shipped for operators and teams at, and published in · click a name</p>
      <div className="trust-marquee">
        <div className="trust-track">
          {[...names, ...names].map((n, i) => (
            <NoteButton
              key={i}
              note={profile.trustNotes[n]}
              className="trust-item"
              plus={false}
              aria-hidden={i >= names.length ? true : undefined}
              tabIndex={i >= names.length ? -1 : undefined}
            >
              {n}
            </NoteButton>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 20%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);
  return (
    <section className="showcase-wrap" aria-label="Current project" ref={ref}>
      <motion.div className="window" style={{ scale, rotateX, y, transformPerspective: 1400 }}>
        <div className="window-bar">
          <span className="lights">
            <i />
            <i />
            <i />
          </span>
          <a className="url" href={profile.raiseme} target="_blank" rel="noreferrer">
            raiseme.io
          </a>
        </div>
        <div className="window-body">
          <div className="window-head">
            <span>RAISE-Me</span>
            <span>Skills · Training · Employment</span>
            <a href={profile.raiseme} target="_blank" rel="noreferrer" className="window-visit">
              Visit raiseme.io <ArrowUpRight size={14} />
            </a>
          </div>
          <h2 className="window-big">FOUR AGENTS</h2>
          <div className="agents">
            {[
              ["Evaluate-Me", "assesses skills by voice and documents", "lime"],
              ["Train-Me", "builds the learning path", "yellow"],
              ["Jobify-Me", "matches roles to evidence", "pink"],
              ["Place-Me", "supports the placement", "lavender"],
            ].map(([name, what, tone], i) => (
              <div key={name} className={`agent tone-${tone}`} style={{ ["--i" as string]: i }} data-tilt="12">
                <strong>{name}</strong>
                <span>{what}</span>
              </div>
            ))}
          </div>
          <Scribble kind="circle" className="scrib-window" />
          <span className="hand-note">
            built solo,
            <br />
            concept → product
          </span>
          <Scribble kind="arrow" className="scrib-arrow" />
        </div>
      </motion.div>
    </section>
  );
}

function Impact() {
  return (
    <section id="impact" className="section impact">
      <div className="container">
        <h2 className="section-title">
          <Words text="Problems I've turned into products" />
          <Scribble kind="underline" className="scrib-title" />
        </h2>
        <p className="section-lede">Real problems, what I built, and what changed. Every result here shipped.</p>
        <div className="cases">
          {profile.cases.map((c, i) => (
            <Reveal key={c.problem}>
              <article className={`case tone-top-${c.tone}`} data-tilt="5" style={{ ["--i" as string]: i }}>
                <span className="case-where">{c.where}</span>
                <p className="case-problem">
                  <b>Problem</b>
                  {c.problem}
                </p>
                <p className="case-built">
                  <b>Built</b>
                  {c.built}
                </p>
                <p className="case-result">
                  <b>Result</b>
                  {c.result}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const steps = profile.process;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [reached, setReached] = useState(-1);
  useMotionValueEvent(scrollYProgress, "change", (v) => setReached(Math.floor(v * steps.length - 0.15)));
  return (
    <section id="process" className="section process">
      <div className="container process-grid">
        <div className="process-sticky">
          <h2 className="mega">
            <Words text="Zero to product-ready" /> <span className="mega-mark">is the job</span>
          </h2>
          <p className="section-lede">
            The full software lifecycle, end to end, with AI at the centre. This is how{" "}
            <a href={profile.raiseme} target="_blank" rel="noreferrer" className="inline-link">
              RAISE-Me
            </a>{" "}
            went from a concept to a working product, with me as its only developer.
          </p>
        </div>
        <div className="process-steps" ref={ref}>
          <div className="process-line" aria-hidden="true">
            <motion.span style={{ scaleY: fill }} />
          </div>
          {steps.map((st, i) => (
            <div key={st.step} className={`pstep ${i <= reached ? "is-on" : ""}`}>
              <span className="pstep-num">0{i + 1}</span>
              <div>
                <h3>{st.step}</h3>
                <p>{st.text}</p>
                <p className="pstep-proof">
                  <b>In RAISE-Me</b> {st.proof}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Glance() {
  return (
    <section className="glance" aria-label="At a glance">
      <div className="container">
        <Reveal>
          <dl className="glance-grid">
            {profile.glance.map((g) => (
              <div key={g.k} className="glance-item">
                <dt>{g.k}</dt>
                <dd>{g.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Testimonial({ t, i }: { t: (typeof profile.testimonials)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const speed = [60, -40, 90, -20][i % 4];
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return (
    <motion.div ref={ref} className={`quote-wrap quote-${i}`} style={{ y }}>
      <figure className={`quote tone-q-${t.tone}`} data-tilt="5">
        <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
        <figcaption>
          <span className={`quote-avatar tone-${t.tone}`} aria-hidden="true">
            {t.initials}
          </span>
          <span className="quote-who">
            <b>{t.name}</b>
            <span>{t.role}</span>
          </span>
        </figcaption>
        <NoteButton
          note={{ kicker: t.relation, title: t.name, body: t.more }}
          className="quote-more"
          plus={false}
        >
          Read more +
        </NoteButton>
      </figure>
    </motion.div>
  );
}

function Testimonials() {
  return (
    <section id="kind-words" className="section testimonials">
      <div className="container">
        <h2 className="section-title testimonials-title">
          <Words text="What people I've worked with say" />
          <Scribble kind="underline" className="scrib-title" />
        </h2>
        <div className="quotes">
          {profile.testimonials.map((t, i) => (
            <Testimonial key={t.name} t={t} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Toolbox() {
  const openNote = useNote();
  const tones = ["st-lime", "st-yellow", "st-pink", "st-lavender", "st-white", "st-ink"];
  const items: StageItem[] = profile.tools.map((t, i) => ({
    id: `tool-${i}`,
    w: Math.max(110, t.length * 15 + 54),
    h: 60,
    shape: "pill",
    className: tones[i % tones.length],
    node: <b>{t}</b>,
    desktopOnly: i >= 11,
  }));
  return (
    <section className="toolbox" aria-label="Tools I work with">
      <div className="container toolbox-head">
        <Reveal>
          <h2 className="section-title">
            <Words text="The stack I ship with" />
            <Scribble kind="underline" className="scrib-title" />
          </h2>
          <p className="section-lede">From model APIs down to the database. Drag them, or click one to see where I use it.</p>
        </Reveal>
      </div>
      <PhysicsStage
        items={items}
        start="inview"
        className="toolbox-stage"
        onItemClick={(id, x, y) => {
          const t = profile.tools[Number(id.replace("tool-", ""))];
          if (t) openNote({ kicker: "In my stack", title: t, body: profile.toolNotes[t] ?? "" }, x, y);
        }}
      />
      <div className="container skills">
        {profile.skills.map((g) => (
          <div key={g.group} className="skill-group">
            <h3>{g.group}</h3>
            <p>
              {g.items.map((it) => (
                <span key={it} className="skill">
                  {it}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
      <ul className="sr-only">
        {profile.tools.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </section>
  );
}

function Capabilities() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stackRef = useRef<HTMLDivElement>(null);
  const caps = profile.capabilities;

  // Sticky cards never leave the viewport once pinned, so the active card comes
  // from how far the stack has scrolled, not from intersection.
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start 60%", "end 60%"] });
  useEffect(
    () =>
      scrollYProgress.on("change", (p) => {
        setActive(Math.min(caps.length - 1, Math.max(0, Math.floor(p * caps.length))));
      }),
    [scrollYProgress, caps.length],
  );

  const jump = (i: number) => {
    const el = stackRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight;
    smoothScrollTo(top + (span * (i + 0.5)) / caps.length - window.innerHeight * 0.6, 0);
  };
  const cur = caps[active];

  return (
    <section id="work" className="caps">
      <div className="container caps-grid">
        <div className="caps-sticky">
          <h2 className="mega">
            <Words text="Agentic AI, shipped" />{" "}
            <span className="mega-mark">
              end to end
              <Scribble kind="underline" className="scrib-under" />
            </span>
          </h2>
          <div className="caps-tabs" role="tablist" aria-label="What I build">
            {caps.map((c, i) => (
              <button
                key={c.kicker}
                role="tab"
                aria-selected={i === active}
                className={`caps-tab ${i === active ? "is-active" : ""} tone-${c.tone}-hover`}
                onClick={() => jump(i)}
              >
                <span className="caps-num">0{i + 1}</span> {c.kicker}
              </button>
            ))}
          </div>
          <div className="caps-copy">
            <AnimatePresence mode="wait">
              <motion.div
                key={cur.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3>{cur.title}</h3>
                <p>{cur.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="caps-stack" ref={stackRef}>
          {caps.map((c, i) => (
            <div
              key={c.title}
              className="caps-step"
              data-i={i}
              style={{ ["--i" as string]: i }}
              ref={(n) => {
                stepRefs.current[i] = n;
              }}
            >
              <div className={`caps-card tone-${c.tone}`} data-tilt="4">
                <span className="caps-card-label">
                  0{i + 1} · {c.kicker}
                </span>
                <CapabilityVisual kind={c.visual} />
                <div className="caps-card-mobile">
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ribbons() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const xa = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const xb = useTransform(scrollYProgress, [0, 1], ["-22%", "0%"]);
  const a = ["AGENTIC AI", "RAG", "VOICE AGENTS", "LLM EVALS", "FORECASTING", "MCP", "FULL STACK"];
  const row = (cls: string, dir: string) => (
    <div className={`ribbon ${cls}`}>
      <motion.div className="ribbon-shift" style={{ x: dir === "to-left" ? xa : xb }}>
      <div className={`ribbon-track ${dir}`}>
        {[...a, ...a, ...a].map((t, i) => (
          <span key={i}>
            {t} <i>✦</i>
          </span>
        ))}
      </div>
      </motion.div>
    </div>
  );
  return (
    <div className="ribbons" aria-hidden="true" ref={ref}>
      {row("ribbon-lime", "to-left")}
      {row("ribbon-pink", "to-right")}
    </div>
  );
}

function Experience() {
  const [activeJob, setActiveJob] = useState(profile.experience[0].id);
  const job = profile.experience.find((e) => e.id === activeJob) ?? profile.experience[0];
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-title">
            <Words text="Where I've shipped it" />
          </h2>
        </Reveal>
        <LayoutGroup>
          <div className="tabs" role="tablist" aria-label="Experience">
            {profile.experience.map((e) => (
              <button
                key={e.id}
                role="tab"
                aria-selected={e.id === activeJob}
                className={`tab ${e.id === activeJob ? "tab-active" : ""}`}
                onClick={() => setActiveJob(e.id)}
              >
                {e.id === activeJob && <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="tab-label">{e.tab}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
        <div className="job" role="tabpanel">
          <AnimatePresence mode="wait">
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="job-head">
                <div>
                  <h3>{job.title}</h3>
                  <p className="job-org">
                    {job.org} · {job.where}
                  </p>
                </div>
                <span className="job-period">{job.period}</span>
              </div>
              <ul className="job-points">
                {job.points.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i + 0.1 }}
                  >
                    <WithRaise text={p} />
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="band" aria-label="Results">
      <div className="container band-grid">
        {profile.stats.map((s, i) => (
          <Reveal key={s.label}>
            <NoteButton
              note={profile.notes[s.note as keyof typeof profile.notes]}
              className={`stat stat-${i}`}
              data-tilt="10"
            >
              <span className="stat-value">
                <CountUp value={s.value} />
              </span>
              <span className="stat-label">{s.label}</span>
            </NoteButton>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const measure = () => {
      const wide = window.matchMedia("(min-width: 900px)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setPinned(wide && !reduced);
      const track = trackRef.current;
      if (track) setOverflow(Math.max(0, track.scrollWidth - window.innerWidth + 64));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -overflow]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`projects-wrap ${pinned ? "is-pinned" : ""}`}
      style={pinned ? { height: `calc(100vh + ${overflow}px)` } : undefined}
    >
      <div className="projects-sticky">
        <div className="container projects-head">
          <h2 className="section-title">
            <Words text="Side builds, on my own time" />
            <Scribble kind="underline" className="scrib-title" />
          </h2>
          {pinned && (
            <div className="projects-progress" aria-hidden="true">
              <motion.span style={{ width: bar }} />
            </div>
          )}
        </div>
        <motion.div ref={trackRef} className="projects-track" style={pinned ? { x } : undefined}>
          {profile.projects.map((p, i) => (
            <a key={p.name} href={p.link} target="_blank" rel="noreferrer" className={`project tilt-${i % 2 ? "r" : "l"}`} data-tilt="6" data-cursor="open ↗">
              <div className={`project-media tone-${p.tone}`}>
                {p.thumbnail ? (
                  <Image src={p.thumbnail} alt="" fill sizes="(max-width: 900px) 85vw, 520px" />
                ) : (
                  <svg viewBox="0 0 400 200" className="enf-art" aria-hidden="true">
                    <path d="M0 110 C 40 80, 60 140, 100 100 S 160 60, 200 105 S 260 150, 300 95 S 360 70, 400 100" />
                    <rect x="150" y="60" width="110" height="80" rx="6" />
                  </svg>
                )}
              </div>
              <div className="project-body">
                <h3>
                  {p.name} <ArrowUpRight size={18} />
                </h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
          <div className="project project-more">
            <span className="more-title">Earlier builds</span>
            {profile.earlierWork.map((w) => (
              <a key={w.link} href={w.link} target="_blank" rel="noreferrer">
                {w.name} <ArrowUpRight size={14} />
              </a>
            ))}
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm more-gh">
              <Github size={16} /> All on GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Awards() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-14, -3, 5]);
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const badgeRotate = useTransform(scrollYProgress, [0.05, 0.42], [180, 0]);

  return (
    <section className="section awards-sec" ref={ref}>
      <div className="container awards-grid">
        <div className="awards-visual">
          <motion.figure className="polaroid" style={{ rotate, y }}>
            <span className="tape tape-l" aria-hidden="true" />
            <span className="tape tape-r" aria-hidden="true" />
            <div className="polaroid-img">
              <Image
                src="/images/awards/galloping-horse-award.png"
                alt="Receiving the SEC Rising Star award at Huawei"
                fill
                sizes="(max-width: 900px) 90vw, 460px"
              />
            </div>
            <figcaption>SEC Rising Star night, 2024</figcaption>
          </motion.figure>
          <motion.div className="horse-badge" style={{ rotate: badgeRotate }}>
            <NoteButton note={profile.notes.horse} className="badge-btn" plus={false} aria-label="About the Galloping Horse Award">
              <SpinBadge text="GALLOPING HORSE AWARD • HUAWEI • 4 TIMES • " center="4×" />
            </NoteButton>
          </motion.div>
        </div>

        <div className="awards-list">
          <Reveal>
            <h2 className="section-title">
              <Words text="Four Galloping Horse Awards" />
              <Scribble kind="underline" className="scrib-title" />
            </h2>
            <p className="section-lede">Huawei Technologies, 2024 to 2026, alongside a Grade A performance rating in both 2024 review cycles.</p>
          </Reveal>
          <div className="awards">
            {profile.awards.map((a, i) => (
              <Reveal key={a.title}>
                <article className={`award tone-border-${i % 4}`} data-tilt="6">
                  <span className="award-year">{a.year}</span>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Published() {
  return (
    <section className="published" aria-label="Publications">
      <div className="container">
        <Reveal>
          <div className="published-inner">
            <span className="published-label">
              Also published
              <Scribble kind="sparks" className="scrib-pub" />
            </span>
            <ul>
              {profile.publications.map((p) => (
                <li key={p.doi}>
                  <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer">
                    <span className="pub-venue">{p.venue}</span> <span className="pub-year">{p.year}</span>
                    <span className="pub-title">{p.title}</span>
                    <ArrowUpRight size={15} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const [formState, setFormState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setFormState("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: "Portfolio message" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setFormState("sent");
      form.reset();
    } catch {
      setFormState("error");
    }
  }

  return (
    <section id="contact" className="cta">
      <div className="container cta-inner">
        <h2 className="cta-title">
          <Words text="Building something with AI?" />{" "}
          <span className="cta-mark">Let&apos;s talk.</span>
        </h2>
        <p className="cta-sub">Email is fastest. I&apos;m in Dhaka (UTC+6) and usually reply within a day.</p>
        <div className="hero-ctas">
          <a href={`mailto:${profile.email}`} className="btn btn-lime">
            <Mail size={16} /> {profile.email}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost btn-ghost-light">
            <Linkedin size={16} /> LinkedIn
          </a>
          <a href={profile.cv} download className="btn btn-ghost btn-ghost-light">
            <Download size={16} /> CV (PDF)
          </a>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <input name="name" placeholder="Your name" required aria-label="Your name" />
          <input name="email" type="email" placeholder="Your email" required aria-label="Your email" />
          <textarea name="message" placeholder="What are you building?" rows={4} required aria-label="Message" />
          <input type="text" name="_honey" className="hp" tabIndex={-1} autoComplete="off" />
          <button type="submit" className="btn btn-lime" disabled={formState === "sending"}>
            {formState === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className="form-status" role="status">
            {formState === "sent" && "Thanks, your message is on its way."}
            {formState === "error" && "That didn't go through. Please email me directly."}
          </p>
        </form>
      </div>
    </section>
  );
}

/* ============================================================ page */

export function HomePage() {
  const { scrollY } = useScroll();
  const [navHidden, setNavHidden] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (Math.abs(v - prev) < 4) return;
    setNavHidden(v > prev && v > 240);
  });
  return (
    <NoteProvider>
    <div className="site">
      <Interactions />
      <div className="progress" aria-hidden="true" />
      <header className={`nav ${navHidden ? "nav-hidden" : ""}`}>
        <nav className="nav-inner" aria-label="Main">
          <div className="nav-links">
            <a href="#impact">Impact</a>
            <a href="#process">Process</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
          </div>
          <Link href="/" className="wordmark" aria-label="Ahnaf Samin, home">
            AHNAF<span className="wordmark-script">samin</span>
          </Link>
          <div className="nav-actions">
            <a href={profile.cv} download className="nav-cv">
              <Download size={15} /> CV
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="nav-icon" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="nav-icon" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="#contact" className="btn btn-lime btn-sm">
              Say hello
            </a>
          </div>
        </nav>
      </header>

      <main>
        <Hero />

        <Trust />
        <Showcase />
        <Process />
        <Impact />

        <Toolbox />
        <Capabilities />
        <Ribbons />
        <Experience />
        <Glance />
        <Stats />
        <Projects />
        <Awards />
        <Testimonials />
        <Published />
        <Contact />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <Link href="/" className="wordmark wordmark-sm">
            AHNAF<span className="wordmark-script">samin</span>
          </Link>
          <div className="footer-links">
            <a href="#impact">Impact</a>
            <a href="#process">Process</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <Link href="/blog">Blog</Link>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
          <span className="footer-copy">© {new Date().getFullYear()} Ahnaf Samin</span>
        </div>
      </footer>
    </div>
    </NoteProvider>
  );
}
