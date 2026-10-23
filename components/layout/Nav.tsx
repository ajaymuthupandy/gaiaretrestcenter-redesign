"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Logo, Mark } from "@/components/ui/Brand";
import Button from "@/components/ui/Button";
import type { Img } from "@/content/img";
import { site } from "@/content/site";

export type NavEntry = { label: string; href: string; img: Img; children?: { label: string; href: string }[] };

const quick = [
  { label: "Retreats", href: "/retreats" },
  { label: "Venue", href: "/venue-rental" },
  { label: "Rooms", href: "/rooms" },
  { label: "Therapies", href: "/holistic-therapies" },
];

export default function Nav({ items }: { items: NavEntry[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      const atBottom = y + window.innerHeight >= document.documentElement.scrollHeight - 4;
      setScrolled(y > 40);
      if (y < 200) setHidden(false);
      else if (atBottom || y > last + 6) setHidden(true);
      else if (y < last - 6) setHidden(false);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    // Modal menu: the page behind leaves the tab order and the accessibility tree.
    const behind = [document.querySelector("main"), document.querySelector("body > footer")];
    behind.forEach((el) => el?.toggleAttribute("inert", open));
    if (!open) {
      const a = document.activeElement;
      if (a && overlayRef.current?.contains(a)) menuBtn.current?.focus();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const sel = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';
      const els = [headerRef.current, overlayRef.current]
        .flatMap((r) => (r ? Array.from(r.querySelectorAll<HTMLElement>(sel)) : []))
        .filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      const i = els.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (i === -1 || i === els.length - 1)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 px-[var(--frame)] pt-[var(--frame)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${
          hidden && !open ? "-translate-y-[130%]" : "translate-y-0"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-6 rounded-[var(--radius-panel)] px-4 text-cream transition-[background-color,padding,box-shadow] duration-700 md:px-8 ${
            scrolled && !open ? "bg-ink/80 py-2.5 shadow-[0_10px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl" : "bg-transparent py-4 md:py-6"
          }`}
        >
          <Link href="/" aria-label="Gaia Retreat Center — home" className="text-gold transition-opacity hover:opacity-80">
            <Logo />
          </Link>
          <nav className={`hidden items-center gap-9 ${open ? "" : "xl:flex"}`} aria-label="Primary">
            {quick.map((q) => (
              <Link
                key={q.href}
                href={q.href}
                className={`caps group relative !text-[0.8rem] ${pathname.startsWith(q.href) ? "text-gold" : "text-cream/85 hover:text-cream"}`}
              >
                {q.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-gold transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <Button href="/contact" variant="gold" arrow={false} className="!px-6 !py-3 !text-[0.76rem]">
                Enquire
              </Button>
            </span>
            <button
              ref={menuBtn}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="group flex h-11 items-center gap-3 rounded-full border border-cream/30 pl-5 pr-4 transition-colors hover:border-gold"
            >
              <span className="caps !text-[0.76rem]">{open ? "Close" : "Menu"}</span>
              <span className="relative block h-2.5 w-5">
                <span className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ${open ? "top-1/2 -rotate-45" : "top-full"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={overlayRef}
            id="site-menu"
            className="fixed inset-0 z-40 flex bg-ink text-cream"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="relative hidden w-[42%] overflow-hidden lg:block">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={hover}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image src={items[hover].img.src} alt="" fill sizes="42vw" className="object-cover" />
                  <div className="absolute inset-0 bg-ink/25" />
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-ink/70 to-transparent" />
              <Mark className="absolute bottom-10 left-10 h-16 text-gold/90" />
            </div>
            <div className="flex flex-1 flex-col justify-between overflow-y-auto px-4 pb-8 pt-28 md:px-14 md:pt-32">
              <ul className="flex flex-col">
                {items.map((it, i) => (
                  <motion.li
                    key={it.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.045, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    onMouseEnter={() => setHover(i)}
                    className="flex flex-wrap items-baseline gap-x-6 border-b border-cream/10 py-2.5 md:py-3"
                  >
                    <Link
                      href={it.href}
                      className={`display text-[1.9rem] leading-none transition-colors duration-300 sm:text-4xl xl:text-5xl ${
                        pathname === it.href ? "text-gold" : "hover:text-gold"
                      }`}
                    >
                      {it.label}
                    </Link>
                    {it.children?.map((c) => (
                      <Link key={c.href} href={c.href} className="caps -my-3 py-3 !text-[0.68rem] text-cream/60 transition-colors hover:text-gold">
                        {c.label}
                      </Link>
                    ))}
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-10 flex flex-wrap items-end justify-between gap-6 text-sm text-cream/60"
              >
                <div>
                  <a href={`mailto:${site.email}`} className="block text-cream hover:text-gold">
                    {site.email}
                  </a>
                  <span>{site.address[0]}, Ubud, Bali</span>
                </div>
                <div className="caps flex gap-6 !text-[0.68rem]">
                  <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    Instagram
                  </a>
                  <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    Facebook
                  </a>
                  <a href={site.social.tripadvisor} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    TripAdvisor
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
