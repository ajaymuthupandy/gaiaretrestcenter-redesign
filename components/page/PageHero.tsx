"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRef, type CSSProperties, type ReactNode } from "react";
import SplitReveal from "@/components/motion/SplitReveal";
import { useIntroReady } from "@/components/layout/Intro";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import type { Img } from "@/content/img";

type Fact = { value: string; label: string };

export default function PageHero({
  title,
  line,
  image,
  facts,
  children,
  position = "50% 50%",
}: {
  title: string;
  line?: string;
  image: Img;
  facts?: Fact[];
  children?: ReactNode;
  position?: string;
}) {
  const ready = useIntroReady();
  const root = useRef<HTMLElement>(null);
  // Phones: cap the title so its longest word fits the line (~0.7em per display-caps glyph; 3rem = frame + gutters).
  const longest = Math.max(...title.split(/\s+/).map((w) => w.length));
  const fit = { "--ph-fit": `calc((100vw - 3rem) / ${(longest * 0.7).toFixed(2)})` } as CSSProperties;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-ph-img]", { yPercent: 20, ease: "none", scrollTrigger: st });
      gsap.to("[data-ph-copy]", { yPercent: -25, opacity: 0.2, ease: "none", scrollTrigger: st });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative isolate flex min-h-[max(600px,calc(100svh-var(--frame)*2))] items-end overflow-hidden bg-ink text-cream"
    >
      <div data-ph-img className="absolute inset-0 -z-10 will-change-transform">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.2 }}
          animate={{ scale: ready ? 1 : 1.2 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image src={image.src} alt={image.alt} fill priority sizes="(max-aspect-ratio: 3/4) 250vw, 100vw" className="object-cover" style={{ objectPosition: position }} />
        </motion.div>
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-ink/20 to-ink/85" />

      <div data-ph-copy className="mx-auto w-full max-w-[1800px] px-4 pb-10 pt-32 md:px-10 md:pb-14" style={fit}>
        <SplitReveal
          as="h1"
          text={title}
          by="lines"
          onMount
          play={ready}
          stagger={0.1}
          className="display max-w-[16ch] text-[length:min(clamp(2.75rem,12vw,4.5rem),var(--ph-fit))] leading-[0.9] md:text-[clamp(2rem,9.2vw,9rem)]"
          lineClassName={(i) => (i > 0 ? "text-gold" : "")}
        />
        {(line || facts || children) && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 24 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 grid gap-6 border-t border-cream/20 pt-6 md:grid-cols-12 md:items-end"
          >
            {line && <p className="max-w-lg text-lg text-cream/85 md:col-span-5 md:text-xl">{line}</p>}
            {facts && (
              <dl className="grid grid-cols-3 gap-x-4 gap-y-4 md:col-span-7 md:flex md:flex-wrap md:justify-end md:gap-x-10">
                {facts.map((f) => (
                  <div key={f.label} className="flex flex-col-reverse">
                    <dt className="caps text-cream/60">{f.label}</dt>
                    <dd className="display text-3xl text-gold md:text-4xl">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {children && <div className="flex flex-wrap gap-3 md:col-span-7 md:justify-end">{children}</div>}
          </motion.div>
        )}
      </div>
    </section>
  );
}
