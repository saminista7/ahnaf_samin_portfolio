"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Scroll to an element or y position through Lenis when it is running. */
export function smoothScrollTo(target: number | HTMLElement, offset = -80) {
  if (window.__lenis) window.__lenis.scrollTo(target, { offset, duration: 1.2 });
  else if (typeof target === "number") window.scrollTo({ top: target + offset, behavior: "smooth" });
  else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: "smooth" });
}

/**
 * Site-wide feel, mounted once:
 *  - Lenis inertia scrolling (mouse wheel only; touch keeps native scrolling)
 *  - a soft cursor follower that grows over links and shows a label on [data-cursor]
 *  - magnetic buttons (.btn, .nav-icon, .figure-tag) via the `translate` property
 *  - pointer tilt + spotlight on [data-tilt] cards via CSS variables
 * Everything is skipped for reduced motion; cursor, magnet and tilt only run on fine pointers.
 */
export function Interactions() {
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    // ---- smooth scroll
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
    window.__lenis = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -70, duration: 1.4 });
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onAnchor);
    cleanups.push(() => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onAnchor);
      lenis.destroy();
      delete window.__lenis;
    });

    if (!fine) return () => cleanups.forEach((c) => c());

    // ---- cursor follower
    const ring = ringRef.current!;
    const label = labelRef.current!;
    document.documentElement.classList.add("has-cursor");
    let tx = -100,
      ty = -100,
      cx = -100,
      cy = -100;
    let cursorRaf = 0;
    const follow = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      ring.style.transform = `translate(${cx}px, ${cy}px)`;
      cursorRaf = requestAnimationFrame(follow);
    };
    cursorRaf = requestAnimationFrame(follow);

    // ---- magnet + tilt state
    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;
    const releaseMagnet = () => {
      if (magnet) magnet.style.translate = "";
      magnet = null;
    };
    const releaseTilt = () => {
      if (tilt) {
        tilt.style.removeProperty("--rx");
        tilt.style.removeProperty("--ry");
        tilt.classList.remove("is-tilting");
      }
      tilt = null;
    };

    const updateCursor = (t: HTMLElement | null) => {
      if (!t) return;
      const labelled = t.closest<HTMLElement>("[data-cursor]");
      const interactive = t.closest("a, button, [role=tab], input, textarea, .sticker");
      ring.classList.toggle("is-label", !!labelled);
      ring.classList.toggle("is-link", !labelled && !!interactive);
      ring.classList.toggle("is-text", !!t.closest("input, textarea"));
      if (labelled) label.textContent = labelled.dataset.cursor!;
    };
    let scrollRaf = 0;
    const onScrollCursor = () => {
      cancelAnimationFrame(scrollRaf);
      scrollRaf = requestAnimationFrame(() => updateCursor(document.elementFromPoint(tx, ty) as HTMLElement | null));
    };
    window.addEventListener("scroll", onScrollCursor, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScrollCursor));

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      const t = e.target as HTMLElement;

      updateCursor(t);

      // magnet
      const m = t.closest<HTMLElement>(".btn, .nav-icon, .figure-tag, .caps-tab");
      if (m !== magnet) releaseMagnet();
      if (m) {
        magnet = m;
        const r = m.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        m.style.translate = `${dx * 0.22}px ${dy * 0.32}px`;
      }

      // tilt
      const c = t.closest<HTMLElement>("[data-tilt]");
      if (c !== tilt) releaseTilt();
      if (c) {
        tilt = c;
        c.classList.add("is-tilting");
        const r = c.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const max = Number(c.dataset.tilt) || 7;
        c.style.setProperty("--rx", `${(0.5 - py) * max}deg`);
        c.style.setProperty("--ry", `${(px - 0.5) * max}deg`);
        c.style.setProperty("--mx", `${px * 100}%`);
        c.style.setProperty("--my", `${py * 100}%`);
      }
    };
    const onLeaveDoc = () => {
      ring.classList.add("is-hidden");
      releaseMagnet();
      releaseTilt();
    };
    const onEnterDoc = () => ring.classList.remove("is-hidden");
    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveDoc);
    document.documentElement.addEventListener("pointerenter", onEnterDoc);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    cleanups.push(() => {
      cancelAnimationFrame(cursorRaf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeaveDoc);
      document.documentElement.removeEventListener("pointerenter", onEnterDoc);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.classList.remove("has-cursor");
    });

    return () => cleanups.forEach((c) => c());
  }, []);

  return (
    <div ref={ringRef} className="cursor-ring" aria-hidden="true">
      <span ref={labelRef} className="cursor-label" />
    </div>
  );
}
