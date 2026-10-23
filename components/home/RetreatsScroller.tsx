"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { framePx, gsap, useGSAP } from "@/lib/gsap";
import { Arrow } from "@/components/ui/Button";
import type { Img } from "@/content/img";

export type RetreatCard = { title: string; line: string; meta: string; href: string; image: Img };

/** Desktop: pinned horizontal track. Mobile: stacked full-bleed cards. */
export default function RetreatsScroller({ cards }: { cards: RetreatCard[] }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - el.parentElement!.clientWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: () => `top ${framePx()}px`,
            end: () => `+=${distance()}`,
            scrub: 0.8,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-card-img]", root.current).forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
        gsap.to("[data-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: () => `top ${framePx()}px`, end: () => `+=${distance()}`, scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden rounded-[var(--radius-panel)] bg-ink text-cream" aria-label="Signature retreats">
      <div ref={track} className="flex flex-col lg:h-[calc(100svh-var(--frame)*2)] lg:w-max lg:flex-row">
        <div className="flex flex-col justify-between gap-10 px-4 py-16 md:px-10 lg:w-[38vw] lg:py-28 xl:w-[34vw]">
          <h2 className="display text-[clamp(2.8rem,5.6vw,6rem)]">
            Ways to
            <br />
            <span className="text-gold">retreat</span>
          </h2>
          <div className="max-w-sm space-y-6">
            <p className="text-lg text-cream/75">All-inclusive programmes, or the whole villa for your own group. Arrive any day.</p>
            <div className="hidden items-center gap-4 lg:flex">
              <span className="relative h-px w-40 bg-cream/20">
                <span data-progress className="absolute inset-0 origin-left scale-x-0 bg-gold" />
              </span>
              <span className="caps text-cream/60">Scroll</span>
            </div>
          </div>
        </div>

        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group relative block h-[82svh] min-h-[520px] overflow-hidden border-t border-cream/10 lg:h-full lg:w-[52vw] lg:border-l lg:border-t-0 xl:w-[46vw]"
          >
            <div data-card-img className="absolute -inset-x-[10%] inset-y-0">
              <Image
                src={c.image.src}
                alt={c.image.alt}
                fill
                sizes="(min-width:1024px) 55vw, 100vw"
                className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/30" />
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-10">
              <h3 className="display text-[clamp(2.2rem,4vw,4.4rem)]">{c.title}</h3>
              <div className="mt-4 flex items-end justify-between gap-6">
                <div>
                  <p className="max-w-md text-lg text-cream/80 lg:min-h-[3.5em]">{c.line}</p>
                  <p className="caps mt-3 text-gold">{c.meta}</p>
                </div>
                <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-cream/40 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                  <Arrow className="size-5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
