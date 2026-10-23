"use client";

import Link from "next/link";
import { useRef, type ReactNode, type MouseEvent } from "react";

type Variant = "gold" | "light" | "dark" | "ghost-light" | "ghost-dark";

const styles: Record<Variant, string> = {
  gold: "bg-gold text-ink hover:bg-gold-warm",
  light: "bg-cream text-ink hover:bg-white",
  dark: "bg-ink text-cream hover:bg-bronze",
  "ghost-light": "border border-cream/40 text-cream hover:bg-cream hover:text-ink",
  "ghost-dark": "border border-ink/25 text-ink hover:bg-ink hover:text-cream",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  arrow?: boolean;
};

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className={`size-4 ${className}`} aria-hidden>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

/** Pill button with a gentle magnetic pull on pointer devices. */
export default function Button({ href, children, variant = "gold", className = "", external, arrow = true }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.18;
    const y = (e.clientY - r.top - r.height / 2) * 0.3;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  const cls = `group inline-flex items-center justify-center gap-3 rounded-full px-7 py-3.5 caps !text-[0.72rem] transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />}
    </>
  );

  return isExternal ? (
    <a ref={ref} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={cls} onMouseMove={onMove} onMouseLeave={onLeave}>
      {inner}
    </a>
  ) : (
    <Link ref={ref} href={href} className={cls} onMouseMove={onMove} onMouseLeave={onLeave}>
      {inner}
    </Link>
  );
}

/** Understated text link with an animated underline. */
export function TextLink({ href, children, className = "", light }: { href: string; children: ReactNode; className?: string; light?: boolean }) {
  const external = /^(https?:|mailto:)/.test(href);
  const cls = `group inline-flex items-center gap-2 caps !text-[0.7rem] ${light ? "text-cream" : "text-ink"} ${className}`;
  const inner = (
    <>
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-gold transition-transform duration-500 group-hover:scale-x-0" />
      </span>
      <Arrow className="text-gold transition-transform duration-500 group-hover:translate-x-1" />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
