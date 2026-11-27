"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";

export type NoteContent = {
  kicker?: string;
  title: string;
  body: string;
  link?: { href: string; label: string };
};

type Open = { note: NoteContent; x: number; y: number; key: number };
const Ctx = createContext<(note: NoteContent, x: number, y: number) => void>(() => {});

/** Opens a short explainer next to wherever the reader clicked. */
export const useNote = () => useContext(Ctx);

const W = 340;

export function NoteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<Open | null>(null);
  const [height, setHeight] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const counter = useRef(0);

  const show = useCallback((note: NoteContent, x: number, y: number) => {
    counter.current += 1;
    window.__lenis?.stop();
    window.__lenis?.start();
    setOpen({ note, x, y, key: counter.current });
  }, []);
  const close = useCallback(() => setOpen(null), []);

  useLayoutEffect(() => {
    if (open && boxRef.current) setHeight(boxRef.current.offsetHeight);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    let startY = window.scrollY;
    const settle = window.setTimeout(() => (startY = window.scrollY), 500);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onScroll = () => Math.abs(window.scrollY - startY) > 120 && close();
    const onDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      if (boxRef.current?.contains(t) || t.closest("[data-note]")) return;
      close();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onDown);
    boxRef.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onDown);
      window.clearTimeout(settle);
    };
  }, [open, close]);

  // Place the card beside the click, inside the viewport.
  let left = 0,
    top = 0,
    ox = 0,
    oy = 0;
  if (open) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = Math.min(W, vw - 24);
    left = Math.min(Math.max(12, open.x - w / 2), vw - w - 12);
    const h = height || 260;
    const below = open.y + 18;
    top = below + h < vh - 12 ? below : Math.max(12, Math.min(vh - h - 12, open.y - 18 - h));
    ox = open.x - left;
    oy = open.y - top;
  }

  return (
    <Ctx.Provider value={show}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            key={open.key}
            ref={boxRef}
            tabIndex={-1}
            role="dialog"
            aria-label={open.note.title}
            className="note-card"
            style={{ left, top, width: Math.min(W, window.innerWidth - 24) }}
            initial={{ clipPath: `circle(0px at ${ox}px ${oy}px)` }}
            animate={{ clipPath: `circle(900px at ${ox}px ${oy}px)` }}
            exit={{ opacity: 0, y: 6, transition: { duration: 0.18 } }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <button className="note-close" onClick={close} aria-label="Close">
              <X size={16} />
            </button>
            {[
              open.note.kicker && <span className="note-kicker">{open.note.kicker}</span>,
              <h4 className="note-title">{open.note.title}</h4>,
              <p className="note-body">{open.note.body}</p>,
              open.note.link && (
                <a className="note-link" href={open.note.link.href} target="_blank" rel="noreferrer">
                  {open.note.link.label} <ArrowUpRight size={14} />
                </a>
              ),
            ]
              .filter(Boolean)
              .map((node, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  {node}
                </motion.div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

/** A button that explains itself on click. Shows a small "+" so readers know it opens. */
export function NoteButton({
  note,
  className,
  children,
  plus = true,
  ...rest
}: {
  note: NoteContent;
  className?: string;
  children: ReactNode;
  plus?: boolean;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "className" | "children"> & {
    [key: `data-${string}`]: string | undefined;
  }) {
  const open = useNote();
  return (
    <button
      type="button"
      data-note
      data-cursor="more +"
      {...rest}
      className={`note-trigger ${className ?? ""}`}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const x = e.clientX || r.left + r.width / 2;
        const y = e.clientY || r.top + r.height / 2;
        open(note, x, y);
      }}
    >
      {children}
      {plus && (
        <span className="note-plus" aria-hidden="true">
          +
        </span>
      )}
    </button>
  );
}
