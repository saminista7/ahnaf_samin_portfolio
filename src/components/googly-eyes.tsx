"use client";

import { useEffect, useRef } from "react";

/**
 * Two eyes whose pupils follow the cursor. Works inside a rotated physics
 * sticker: the pointer direction is converted into the sticker's own frame
 * using the angle the physics stage writes to data-angle.
 */
export function GooglyEyes({ size = 44, className }: { size?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pupils = Array.from(root.querySelectorAll<HTMLElement>(".pupil"));
    let px = window.innerWidth / 2;
    let py = window.innerHeight / 2;
    let raf = 0;

    const update = () => {
      raf = 0;
      const holder = root.closest<HTMLElement>("[data-angle]");
      const angle = holder ? Number(holder.dataset.angle) || 0 : 0;
      for (const p of pupils) {
        const eye = p.parentElement!.getBoundingClientRect();
        const cx = eye.left + eye.width / 2;
        const cy = eye.top + eye.height / 2;
        let dx = px - cx;
        let dy = py - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const reach = Math.min(dist / 8, eye.width * 0.22);
        dx = (dx / dist) * reach;
        dy = (dy / dist) * reach;
        // rotate into the sticker's local frame
        const c = Math.cos(-angle);
        const s = Math.sin(-angle);
        p.style.transform = `translate(${dx * c - dy * s}px, ${dx * s + dy * c}px)`;
      }
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("pointermove", onMove);
    const idle = window.setInterval(() => !raf && (raf = requestAnimationFrame(update)), 120);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.clearInterval(idle);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <span ref={ref} className={`eyes ${className ?? ""}`} style={{ ["--eye" as string]: `${size}px` }} aria-hidden="true">
      <span className="eye">
        <span className="pupil" />
      </span>
      <span className="eye">
        <span className="pupil" />
      </span>
    </span>
  );
}
