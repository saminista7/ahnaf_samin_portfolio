import type { PropsWithChildren } from "react";

type RevealProps = PropsWithChildren<{
  delay?: number;
  className?: string;
}>;

/**
 * Scroll reveal as progressive enhancement: CSS scroll-driven animation where the
 * browser supports it, plain visible content everywhere else (old browsers, crawlers,
 * link previews, JS failures). Content is never hidden waiting for JavaScript.
 */
export function Reveal({ children, className }: RevealProps) {
  return <div className={className ? `reveal ${className}` : "reveal"}>{children}</div>;
}
