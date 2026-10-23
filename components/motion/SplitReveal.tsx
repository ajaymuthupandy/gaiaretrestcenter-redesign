"use client";

import { motion } from "framer-motion";
import { createElement, type ElementType } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  /** animate when mounted (true) or when scrolled into view (false) */
  onMount?: boolean;
  /** split by "words" (default) or "lines" separated by "\n" */
  by?: "words" | "lines";
  lineClassName?: (i: number) => string;
  /** with onMount: hold the hidden state until true */
  play?: boolean;
};

/** Masked rise reveal for display headings. */
export default function SplitReveal({
  text,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.06,
  onMount = false,
  by = "words",
  lineClassName,
  play = true,
}: Props) {
  const pieces = by === "lines" ? text.split("\n") : text.split(" ");
  const trigger = onMount
    ? { animate: play ? ("show" as const) : ("hidden" as const) }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return createElement(
    as,
    { className, "aria-label": text.replace(/\n/g, " ") },
    <motion.span
      aria-hidden
      initial="hidden"
      {...trigger}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      className={by === "lines" ? "block" : "inline"}
    >
      {pieces.map((p, i) => (
        <span
          key={i}
          className={`${by === "lines" ? "block" : "inline-block"} overflow-hidden pb-[0.08em] -mb-[0.08em] align-top ${lineClassName?.(i) ?? ""}`}
        >
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: "110%", rotate: 2 },
              show: { y: "0%", rotate: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } },
            }}
          >
            {p}
            {by === "words" && i < pieces.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>,
  );
}
