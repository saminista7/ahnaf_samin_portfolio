"use client";

import { ArrowUpRight, Github, Linkedin, Mail, GraduationCap, BookOpen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/reveal";

/* ---------- small pieces ---------- */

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
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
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

/** Hand-drawn style scribbles, drawn as SVG so they stay crisp. */
function Scribble({ kind, className }: { kind: "underline" | "circle" | "arrow" | "sparks"; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (kind === "underline")
    return (
      <svg className={className} viewBox="0 0 300 24" aria-hidden="true">
        <path {...common} d="M4 16 C 70 6, 150 4, 296 10" />
        <path {...common} strokeWidth={3} d="M30 21 C 110 13, 200 12, 270 16" />
      </svg>
    );
  if (kind === "circle")
    return (
      <svg className={className} viewBox="0 0 220 90" aria-hidden="true">
        <path {...common} d="M150 8 C 60 0, 6 22, 10 48 C 14 78, 120 88, 190 70 C 230 58, 214 18, 130 12" />
      </svg>
    );
  if (kind === "arrow")
    return (
      <svg className={className} viewBox="0 0 120 80" aria-hidden="true">
        <path {...common} d="M8 10 C 30 60, 70 66, 108 58" />
        <path {...common} d="M92 44 L 110 58 L 90 70" />
      </svg>
    );
  return (
    <svg className={className} viewBox="0 0 80 60" aria-hidden="true">
      <path {...common} d="M10 50 L 22 18" />
      <path {...common} d="M30 52 L 50 14" />
      <path {...common} d="M44 54 L 70 34" />
    </svg>
  );
}

function SelectionBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="selection">
      {["tl", "tm", "tr", "ml", "mr", "bl", "bm", "br"].map((p) => (
        <span key={p} className={`handle handle-${p}`} aria-hidden="true" />
      ))}
      {children}
    </div>
  );
}

/* ---------- capability visuals (built in HTML, no stock art) ---------- */

function CapabilityVisual({ kind }: { kind: string }) {
  if (kind === "routing")
    return (
      <div className="viz viz-routing">
        <div className="viz-node viz-node-main">request</div>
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
            <span style={{ width: `${pct}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- the page ---------- */

export function HomePage() {
  const [activeJob, setActiveJob] = useState(profile.experience[0].id);
  const job = profile.experience.find((e) => e.id === activeJob) ?? profile.experience[0];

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
    <div className="site">
      {/* NAV */}
      <header className="nav">
        <nav className="nav-inner" aria-label="Main">
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#research">Research</a>
          </div>
          <Link href="/" className="wordmark" aria-label="Ahnaf Samin, home">
            AHNAF<span className="wordmark-script">samin</span>
          </Link>
          <div className="nav-actions">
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
        {/* HERO */}
        <section className="hero">
          <p className="eyebrow">
            {profile.name} · {profile.role}
          </p>
          <SelectionBox>
            <h1 className="hero-title">
              I build <br />
              <Typewriter words={profile.typed} />
            </h1>
          </SelectionBox>
          <p className="hero-sub">{profile.summary}</p>
          <div className="hero-ctas">
            <a href="#work" className="btn btn-lime">
              See the work
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
          </div>
          <div className="proof-pill">
            <span className="avatar">
              <Image src="/images/ahnaf-profile-v2.jpg" alt="" width={56} height={56} />
            </span>
            {profile.proof.map((p, i) => (
              <span key={p}>
                {i > 0 && <span className="sep">·</span>}
                {p}
              </span>
            ))}
          </div>
        </section>

        {/* SHOWCASE WINDOW */}
        <section className="showcase-wrap" aria-label="Current project">
          <Reveal>
            <div className="window">
              <div className="window-bar">
                <span className="lights">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="url">raise-me · agent console</span>
              </div>
              <div className="window-body">
                <div className="window-head">
                  <span>RAISE-Me</span>
                  <span>Skills · Training · Employment</span>
                  <span>2026</span>
                </div>
                <h2 className="window-big">FOUR AGENTS</h2>
                <div className="agents">
                  {[
                    ["Evaluate-Me", "assesses skills by voice and documents", "lime"],
                    ["Train-Me", "builds the learning path", "yellow"],
                    ["Jobify-Me", "matches roles to evidence", "pink"],
                    ["Place-Me", "supports the placement", "lavender"],
                  ].map(([name, what, tone]) => (
                    <div key={name} className={`agent tone-${tone}`}>
                      <strong>{name}</strong>
                      <span>{what}</span>
                    </div>
                  ))}
                </div>
                <Scribble kind="circle" className="scrib scrib-window" />
                <span className="hand-note">
                  sole developer,
                  <br />
                  concept → product
                </span>
                <Scribble kind="arrow" className="scrib scrib-arrow" />
              </div>
            </div>
          </Reveal>
        </section>

        {/* TOOL MARQUEE */}
        <section className="marquee-wrap" aria-label="Tools I work with">
          <p className="marquee-caption">The stack I ship with, from model APIs to the database underneath.</p>
          <div className="marquee">
            <div className="marquee-track">
              {[...profile.tools, ...profile.tools].map((t, i) => (
                <span key={i} className={`marquee-item tone-text-${i % 4}`} aria-hidden={i >= profile.tools.length}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section id="work" className="section">
          <div className="container">
            <Reveal>
              <h2 className="mega">
                Agentic AI, retrieval and evaluation,
                <span className="mega-mark">
                  {" "}
                  shipped end to end
                  <Scribble kind="underline" className="scrib scrib-under" />
                </span>
                <Scribble kind="sparks" className="scrib scrib-sparks" />
              </h2>
            </Reveal>

            <div className="features">
              {profile.capabilities.map((c, i) => (
                <Reveal key={c.title}>
                  <article className={`feature ${i % 2 ? "feature-flip" : ""}`}>
                    <div className="feature-text">
                      <span className={`kicker tone-${c.tone}`}>{c.kicker}</span>
                      <h3>{c.title}</h3>
                      <p>{c.text}</p>
                    </div>
                    <div className={`feature-card tone-${c.tone}`}>
                      <CapabilityVisual kind={c.visual} />
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE (tabs) */}
        <section id="experience" className="section section-tight">
          <div className="container">
            <Reveal>
              <h2 className="section-title">Where I&apos;ve done it</h2>
            </Reveal>
            <div className="tabs" role="tablist" aria-label="Experience">
              {profile.experience.map((e) => (
                <button
                  key={e.id}
                  role="tab"
                  aria-selected={e.id === activeJob}
                  className={`tab ${e.id === activeJob ? "tab-active" : ""}`}
                  onClick={() => setActiveJob(e.id)}
                >
                  {e.tab}
                </button>
              ))}
            </div>
            <div className="job" role="tabpanel">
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
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* STATS BAND */}
        <section className="band" aria-label="Results">
          <div className="container band-grid">
            {profile.stats.map((s) => (
              <Reveal key={s.label}>
                <div className="stat">
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <div className="container">
            <Reveal>
              <h2 className="section-title">
                Things I built on my own time
                <Scribble kind="underline" className="scrib scrib-title" />
              </h2>
            </Reveal>
            <div className="projects">
              {profile.projects.map((p) => (
                <Reveal key={p.name}>
                  <a href={p.link} target="_blank" rel="noreferrer" className="project">
                    <div className={`project-media tone-${p.tone}`}>
                      {p.thumbnail ? (
                        <Image src={p.thumbnail} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" />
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
                </Reveal>
              ))}
            </div>
            <div className="earlier">
              <span className="earlier-label">Earlier builds:</span>
              {profile.earlierWork.map((w) => (
                <a key={w.link} href={w.link} target="_blank" rel="noreferrer">
                  {w.name}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* RESEARCH */}
        <section id="research" className="section section-cream2">
          <div className="container">
            <Reveal>
              <h2 className="section-title">Peer-reviewed research</h2>
              <p className="section-lede">
                Deep learning where a wrong answer is expensive: grid security, medical imaging, and a low-resource
                language.
              </p>
            </Reveal>
            <div className="pubs">
              {profile.publications.map((p) => (
                <Reveal key={p.doi}>
                  <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer" className="pub">
                    <div className="pub-meta">
                      <span className="pub-venue">{p.venue}</span>
                      <span>{p.year}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.note}</p>
                    <span className="pub-doi">
                      doi.org/{p.doi} <ArrowUpRight size={14} />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
            <div className="research-links">
              <a href={profile.scholar} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                <GraduationCap size={16} /> Google Scholar
              </a>
              <a href={profile.orcid} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                <BookOpen size={16} /> ORCID
              </a>
            </div>
          </div>
        </section>

        {/* AWARDS */}
        <section className="section">
          <div className="container">
            <Reveal>
              <div className="awards-head">
                <Image
                  src="/images/awards/galloping-horse-award.png"
                  alt="Galloping Horse Award trophy"
                  width={88}
                  height={88}
                  className="awards-img"
                />
                <div>
                  <h2 className="section-title">Four Galloping Horse Awards</h2>
                  <p className="section-lede">Huawei Technologies, 2024 to 2026.</p>
                </div>
              </div>
            </Reveal>
            <div className="awards">
              {profile.awards.map((a, i) => (
                <Reveal key={a.title} delay={i * 0.05}>
                  <article className={`award tone-border-${i % 4}`}>
                    <span className="award-year">{a.year}</span>
                    <h3>{a.title}</h3>
                    <p>{a.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="edu">
              <strong>{profile.education.degree}</strong>, {profile.education.school} · {profile.education.period}
            </p>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="cta">
          <div className="container cta-inner">
            <Scribble kind="sparks" className="scrib scrib-cta" />
            <h2 className="cta-title">
              Let&apos;s talk about <span className="cta-mark">what you&apos;re building</span>
            </h2>
            <p className="cta-sub">
              The fastest way to reach me is email. I&apos;m in Dhaka (UTC+6) and usually reply within a day.
            </p>
            <div className="hero-ctas">
              <a href={`mailto:${profile.email}`} className="btn btn-lime">
                <Mail size={16} /> {profile.email}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost btn-ghost-light">
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>

            <form onSubmit={handleSubmit} className="form">
              <input name="name" placeholder="Your name" required aria-label="Your name" />
              <input name="email" type="email" placeholder="Your email" required aria-label="Your email" />
              <textarea name="message" placeholder="What's on your mind?" rows={4} required aria-label="Message" />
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
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <Link href="/" className="wordmark wordmark-sm">
            AHNAF<span className="wordmark-script">samin</span>
          </Link>
          <div className="footer-links">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#research">Research</a>
            <Link href="/blog">Blog</Link>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
          <span className="footer-copy">© {new Date().getFullYear()} Ahnaf Samin</span>
        </div>
      </footer>
    </div>
  );
}
