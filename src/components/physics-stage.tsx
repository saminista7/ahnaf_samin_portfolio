"use client";

import Matter from "matter-js";
import type { ReactNode, RefObject } from "react";
import { useEffect, useRef, useState } from "react";

export type StageItem = {
  id: string;
  w: number;
  h: number;
  shape: "circle" | "pill";
  node: ReactNode;
  className?: string;
  /** Mobile only: drop this item to keep the floor uncluttered. */
  desktopOnly?: boolean;
};

type Props = {
  items: StageItem[];
  /** Elements the items bounce off (measured from the DOM, desktop only). */
  obstacles?: RefObject<HTMLElement | null>[];
  /** When to drop: on page load, or when the stage scrolls into view. */
  start?: "load" | "inview";
  /** Where items spawn horizontally. "sides" keeps them out of a centred column. */
  spawn?: "sides" | "anywhere";
  className?: string;
  /** Called on a tap or click (not a drag), with viewport coordinates. */
  onItemClick?: (id: string, x: number, y: number) => void;
};

/**
 * Stickers that fall, bounce and can be dragged. DOM elements are driven by a
 * Matter.js world, so they stay crisp and accessible; the stage itself ignores
 * pointer events, so links and buttons underneath keep working. Touch devices
 * get a flick on tap instead of drag, so the page still scrolls normally.
 */
export function PhysicsStage({ items, obstacles = [], start = "load", spawn = "anywhere", className, onItemClick }: Props) {
  const clickRef = useRef(onItemClick);
  clickRef.current = onItemClick;
  const stageRef = useRef<HTMLDivElement>(null);
  const elRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [mode, setMode] = useState<"pending" | "live" | "static">("pending");

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setMode("static");
      return;
    }

    let cleanup: (() => void) | undefined;
    let started = false;

    const begin = () => {
      if (started) return;
      started = true;
      setMode("live");
      cleanup = run();
    };

    function run() {
      const { Engine, Bodies, Body, Composite, Constraint, Events } = Matter;
      const rect = stage!.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      const narrow = W < 1100;
      const scale = W < 480 ? 0.62 : W < 900 ? 0.78 : 1;

      const engine = Engine.create({ gravity: { x: 0, y: 1, scale: 0.0012 } });
      const wallOpts = { isStatic: true, friction: 0.2 };
      const walls = [
        Bodies.rectangle(W / 2, H + 50, W + 400, 100, wallOpts),
        Bodies.rectangle(-50, H / 2 - 800, 100, H * 2 + 1600, wallOpts),
        Bodies.rectangle(W + 50, H / 2 - 800, 100, H * 2 + 1600, wallOpts),
      ];
      Composite.add(engine.world, walls);

      // Obstacles from the DOM, in stage coordinates. On narrow screens only the
      // ones marked as "always" would make sense, so we keep it simple: desktop only.
      const obstacleBodies: Matter.Body[] = [];
      if (!narrow) {
        for (const ref of obstacles) {
          const el = ref.current;
          if (!el) continue;
          const r = el.getBoundingClientRect();
          const x = r.left - rect.left + r.width / 2;
          const y = r.top - rect.top + r.height / 2;
          obstacleBodies.push(
            Bodies.rectangle(x, y, r.width, r.height, { isStatic: true, chamfer: { radius: 24 }, friction: 0.05 }),
          );
        }
        Composite.add(engine.world, obstacleBodies);
      }

      // Horizontal spawn bands.
      const centre = W / 2;
      const columnHalf = Math.min(460, W * 0.32);
      const pickX = (w: number, i: number) => {
        if (spawn === "sides" && !narrow) {
          // Left gutter only: the right side is where the portrait stands, and
          // nothing should land on a face. They spill toward the centre floor.
          const min = w / 2 + 8;
          const max = Math.max(min + 1, centre - columnHalf - w / 2);
          void i;
          return min + Math.random() * (max - min);
        }
        return w / 2 + 8 + Math.random() * Math.max(1, W - w - 16);
      };

      const live = items.filter((it) => !(narrow && it.desktopOnly));
      const bodies = new Map<string, Matter.Body>();
      live.forEach((it, i) => {
        const w = it.w * scale;
        const h = it.h * scale;
        const x = pickX(w, i);
        const y = -h - i * (narrow ? 120 : 160) - Math.random() * 120;
        const opts = {
          restitution: 0.45,
          friction: 0.12,
          frictionAir: 0.012,
          angle: (Math.random() - 0.5) * 0.8,
        };
        const body =
          it.shape === "circle"
            ? Bodies.circle(x, y, w / 2, opts)
            : Bodies.rectangle(x, y, w, h, { ...opts, chamfer: { radius: Math.min(w, h) / 2 } });
        bodies.set(it.id, body);
      });
      Composite.add(engine.world, [...bodies.values()]);

      // Render loop: copy body transforms onto the DOM nodes.
      let raf = 0;
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(32, now - last);
        last = now;
        Engine.update(engine, dt);
        for (const it of live) {
          const b = bodies.get(it.id);
          const el = elRefs.current[it.id];
          if (!b || !el) continue;
          const w = it.w * scale;
          const h = it.h * scale;
          el.style.width = `${w}px`;
          el.style.height = `${h}px`;
          el.style.transform = `translate(${b.position.x - w / 2}px, ${b.position.y - h / 2}px) rotate(${b.angle}rad)`;
          el.dataset.angle = String(b.angle);
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);

      // Dragging (mouse / pen) and flicking (touch).
      let drag: { c: Matter.Constraint; id: number } | null = null;
      let press: { id: string; x: number; y: number; t: number } | null = null;
      const toStage = (e: PointerEvent) => {
        const r = stage!.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };
      const onDown = (e: PointerEvent) => {
        const target = (e.target as HTMLElement).closest<HTMLElement>("[data-sticker]");
        if (!target) return;
        const b = bodies.get(target.dataset.sticker!);
        if (!b) return;
        const p = toStage(e);
        press = { id: target.dataset.sticker!, x: e.clientX, y: e.clientY, t: performance.now() };
        if (e.pointerType === "touch") return; // a tap is handled on pointerup; a scroll cancels it
        e.preventDefault();
        const local = Matter.Vector.rotate(
          { x: p.x - b.position.x, y: p.y - b.position.y },
          -b.angle,
        );
        const c = Constraint.create({ pointA: p, bodyB: b, pointB: local, stiffness: 0.18, damping: 0.08, length: 0 });
        Composite.add(engine.world, c);
        drag = { c, id: e.pointerId };
        target.setPointerCapture(e.pointerId);
        target.classList.add("is-dragging");
      };
      // Hover: a mouse sweeping through a sticker knocks it in the direction of travel.
      let lastPtr: { x: number; y: number; t: number } | null = null;
      const onMove = (e: PointerEvent) => {
        if (drag && e.pointerId === drag.id) {
          drag.c.pointA = toStage(e);
          return;
        }
        if (e.pointerType !== "mouse") return;
        const p = toStage(e);
        const now = performance.now();
        if (lastPtr && now - lastPtr.t < 80 && p.y > -20 && p.y < H + 20) {
          const dt = Math.max(8, now - lastPtr.t);
          const vx = ((p.x - lastPtr.x) / dt) * 16;
          const vy = ((p.y - lastPtr.y) / dt) * 16;
          const speed = Math.hypot(vx, vy);
          if (speed > 2) {
            for (const b of bodies.values()) {
              if (!Matter.Query.point([b], p).length) continue;
              const k = Math.min(1, 14 / speed) * 0.45;
              Body.setVelocity(b, { x: b.velocity.x + vx * k, y: b.velocity.y + vy * k - 2.5 });
              Body.setAngularVelocity(b, b.angularVelocity + (vx > 0 ? 0.04 : -0.04));
            }
          }
        }
        lastPtr = { x: p.x, y: p.y, t: now };
      };
      const onUp = (e: PointerEvent) => {
        if (press && e.type === "pointerup") {
          const still = Math.hypot(e.clientX - press.x, e.clientY - press.y) < 8;
          const quick = performance.now() - press.t < 400;
          if (still && quick) {
            const b = bodies.get(press.id);
            if (b && e.pointerType === "touch") {
              Body.setVelocity(b, { x: (Math.random() - 0.5) * 10, y: -12 });
              Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.3);
            }
            clickRef.current?.(press.id, e.clientX, e.clientY);
          }
        }
        press = null;
        if (!drag || e.pointerId !== drag.id) return;
        Composite.remove(engine.world, drag.c);
        drag = null;
        stage!.querySelectorAll(".is-dragging").forEach((n) => n.classList.remove("is-dragging"));
      };
      stage!.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);

      // Keep anything that escapes inside the box.
      Events.on(engine, "afterUpdate", () => {
        for (const b of bodies.values()) {
          if (b.position.y > H + 200 || b.position.x < -200 || b.position.x > W + 200) {
            Body.setPosition(b, { x: W / 2, y: -100 });
            Body.setVelocity(b, { x: 0, y: 0 });
          }
        }
      });

      return () => {
        cancelAnimationFrame(raf);
        stage!.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        Engine.clear(engine);
      };
    }

    let io: IntersectionObserver | undefined;
    if (start === "inview") {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            begin();
            io?.disconnect();
          }
        },
        { threshold: 0.35 },
      );
      io.observe(stage);
    } else {
      // Wait a beat so fonts and images have laid out before measuring obstacles.
      const t = window.setTimeout(begin, 450);
      return () => {
        window.clearTimeout(t);
        cleanup?.();
      };
    }

    // Re-run on a real width change (rotation, resize), not on mobile URL-bar jiggle.
    let lastW = window.innerWidth;
    const onResize = () => {
      if (Math.abs(window.innerWidth - lastW) < 40 || !started) return;
      lastW = window.innerWidth;
      cleanup?.();
      cleanup = run();
    };
    window.addEventListener("resize", onResize);

    return () => {
      io?.disconnect();
      window.removeEventListener("resize", onResize);
      cleanup?.();
    };
    // items are static config; obstacles are refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={stageRef} className={`stage stage-${mode} ${className ?? ""}`} aria-hidden="true">
      {items.map((it) => (
        <div
          key={it.id}
          ref={(n) => {
            elRefs.current[it.id] = n;
          }}
          data-sticker={it.id}
          data-cursor="drag · click"
          data-note
          className={`sticker sticker-${it.shape} ${it.desktopOnly ? "sticker-desktop" : ""} ${it.className ?? ""}`}
          style={{ width: it.w, height: it.h }}
        >
          {it.node}
        </div>
      ))}
    </div>
  );
}
