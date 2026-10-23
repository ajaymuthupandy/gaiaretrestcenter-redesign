"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Arrow } from "@/components/ui/Button";
import type { Img } from "@/content/img";

export type UpcomingRow = { when: string; title: string; who: string; href: string; image: Img };

export default function UpcomingList({ rows, title }: { rows: UpcomingRow[]; title: string }) {
  const [active, setActive] = useState(0);
  return (
    <section className="grid bg-paper lg:grid-cols-12" aria-label={title}>
      <div className="relative hidden overflow-hidden bg-ink lg:col-span-5 lg:block">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ clipPath: "inset(0 0 100% 0)", scale: 1.1 }}
            animate={{ clipPath: "inset(0 0 0% 0)", scale: 1 }}
            exit={{ opacity: 0.6 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <Image src={rows[active].image.src} alt={rows[active].image.alt} fill sizes="(min-width:1024px) 70vw, 100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="px-4 py-16 md:px-10 md:py-24 lg:col-span-7 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display text-[clamp(2.6rem,5vw,5.4rem)]">{title}</h2>
          <Link href="/upcoming-retreats" className="caps group mb-2 inline-flex items-center gap-2 text-bronze">
            All dates <Arrow className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <ul className="mt-10 border-t border-ink/15">
          {rows.map((r, i) => (
            <li key={r.title} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <Link
                href={r.href}
                className="group grid grid-cols-12 items-center gap-4 border-b border-ink/15 py-6 transition-colors md:py-8"
              >
                <span className={`caps col-span-12 transition-colors sm:col-span-3 ${active === i ? "text-bronze" : "text-muted"}`}>{r.when}</span>
                <span className="col-span-10 sm:col-span-8">
                  <span className="display block text-2xl transition-transform duration-500 group-hover:translate-x-2 md:text-[2.1rem]">{r.title}</span>
                  <span className="mt-1 block text-muted">{r.who}</span>
                </span>
                <span
                  className={`col-span-2 flex size-11 items-center justify-center justify-self-end rounded-full border transition-all duration-500 sm:col-span-1 ${
                    active === i ? "border-ink bg-ink text-cream" : "border-ink/20"
                  }`}
                >
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
