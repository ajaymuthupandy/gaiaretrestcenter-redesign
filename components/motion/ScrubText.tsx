"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Words brighten one by one as the paragraph scrolls through the viewport. */
export default function ScrubText({
  text,
  className = "",
  highlight = [],
  as: Tag = "p",
}: {
  text: string;
  className?: string;
  highlight?: string[];
  as?: "p" | "h2";
}) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-w]",
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 45%", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const words = text.split(" ");
  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} data-w className={highlight.includes(w.replace(/[.,—]/g, "")) ? "text-gold" : undefined}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
