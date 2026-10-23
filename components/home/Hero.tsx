"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRef } from "react";
import SplitReveal from "@/components/motion/SplitReveal";
import Button from "@/components/ui/Button";
import { useIntroReady } from "@/components/layout/Intro";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import type { Img } from "@/content/img";

export default function Hero({ image }: { image: Img }) {
  const ready = useIntroReady();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-hero-img]", { yPercent: 18, scale: 1.08, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-copy]", { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: { ...st, end: "70% top" } });
    },
    { scope: root },
  );

  const show = { opacity: ready ? 1 : 0, y: ready ? 0 : 24 };

  return (
    <section ref={root} className="relative isolate h-[calc(100svh-var(--frame)*2)] min-h-[600px] overflow-hidden bg-ink text-cream">
      <div data-hero-img className="absolute inset-0 -z-10 will-change-transform">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.25 }}
          animate={{ scale: ready ? 1 : 1.25 }}
          transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover object-[50%_30%]" />
        </motion.div>
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/55 via-ink/10 to-ink/85" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/50 via-transparent to-transparent" />

      <div data-hero-copy className="mx-auto flex h-full max-w-[1800px] flex-col justify-end px-4 pb-10 md:px-10 md:pb-14">
        <SplitReveal
          as="h1"
          text={"Retreat\nRejuvenate\nRestore"}
          by="lines"
          onMount
          play={ready}
          delay={0.1}
          stagger={0.12}
          className="display text-[clamp(2.6rem,6.5vw,7rem)] leading-[0.95]"
          lineClassName={(i) => (i === 1 ? "text-gold" : "")}
        />
        <div className="mt-8 grid gap-6 border-t border-cream/20 pt-6 md:mt-10 md:grid-cols-12 md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={show}
            transition={{ duration: 1.1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md text-lg text-cream/85 md:col-span-5 md:text-xl"
          >
            A retreat villa among the rice terraces of Ubud, Bali — home to detox, yoga &amp; meditation retreats.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={show}
            transition={{ duration: 1.1, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-3 md:w-fit md:col-span-4 md:max-xl:flex-col xl:col-span-5 xl:flex-nowrap"
          >
            <Button href="/retreats" className="whitespace-nowrap border border-transparent">
              Explore retreats
            </Button>
            <Button href="/venue-rental" variant="ghost-light" className="whitespace-nowrap">
              Host a retreat
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ duration: 1.2, delay: 1 }}
            className="hidden items-center justify-end gap-4 md:col-span-3 md:flex xl:col-span-2"
          >
            <span className="caps text-cream/70">Scroll</span>
            <span className="relative block h-14 w-px overflow-hidden bg-cream/20">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-gold"
                animate={{ y: ["-100%", "200%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
