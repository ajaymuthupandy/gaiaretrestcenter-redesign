"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";

export type AccordionItem = { title: string; content: ReactNode };

export default function Accordion({
  items,
  dark,
  defaultOpen = 0,
  headingLevel = 3,
}: {
  items: AccordionItem[];
  dark?: boolean;
  defaultOpen?: number | null;
  /** each trigger sits in a heading of this level, so the page keeps an outline */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}) {
  const Heading = `h${headingLevel}` as const;
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const line = dark ? "border-cream/15" : "border-ink/15";
  return (
    <div className={`border-t ${line}`}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.title} className={`border-b ${line}`}>
            <Heading>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left md:py-6"
              >
                <span className="display text-lg md:text-2xl">{it.title}</span>
                <span className={`relative size-4 shrink-0 text-gold transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}>
                  <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
                  <span className="absolute left-1/2 top-0 h-full w-px bg-current" />
                </span>
              </button>
            </Heading>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className={`pb-6 pr-8 ${dark ? "text-cream/75" : "text-ink/75"}`}>{it.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
