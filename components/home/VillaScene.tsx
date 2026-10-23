"use client";

import Image from "next/image";
import { useRef } from "react";
import { framePx, gsap, useGSAP } from "@/lib/gsap";
import type { Img } from "@/content/img";

type Chapter = { image: Img; title: string; line: string };

const facts = ["8 Bedrooms", "Infrared Sauna", "Hot Tub", "Chlorine-free Pool", "Massage Room"];

type Inset = { t: number; r: number; b: number; l: number };

/**
 * Drive an element's clip-path inset from a numeric proxy. Tweening the clip-path string directly
 * breaks: the browser collapses `inset(31% 31% 15% 31%)` to three values, so GSAP pairs them up
 * wrong and the left edge snaps to 0 on the first frame.
 */
const insetProxy = (el: HTMLElement, from: Inset) => {
  const box = { ...from };
  const apply = () => {
    el.style.clipPath = `inset(${box.t}% ${box.r}% ${box.b}% ${box.l}%)`;
  };
  apply();
  return { box, apply };
};

/** Pinned scene: a framed photo opens to full screen, then chapters wipe through. */
export default function VillaScene({ chapters }: { chapters: Chapter[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          narrow: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
          wide: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const q = gsap.utils.selector(root);
          const frameEl = q("[data-frame]")[0] as HTMLElement;
          const layerEls = q("[data-layer]") as HTMLElement[];
          const caps = q("[data-cap]");
          const open: Inset = { t: 0, r: 0, b: 0, l: 0 };

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: () => `top ${framePx()}px`,
              end: () => `+=${window.innerHeight * (1.4 + chapters.length * 0.9)}`,
              // Lenis already smooths the scroll; a short scrub just softens wheel steps without lag.
              scrub: 0.3,
              pin: q("[data-stage]")[0],
              invalidateOnRefresh: true,
            },
          });

          const frame = insetProxy(frameEl, ctx.conditions?.narrow ? { t: 32, r: 10, b: 18, l: 10 } : { t: 31, r: 31, b: 15, l: 31 });
          const layers = layerEls.slice(1).map((el) => insetProxy(el, { t: 100, r: 0, b: 0, l: 0 }));
          gsap.set(q("[data-frame-img]"), { scale: 1.35 });
          gsap.set(caps, { autoAlpha: 0, y: 40 });
          gsap.set(q("[data-fact]"), { autoAlpha: 0, y: 20 });

          tl.to(frame.box, { ...open, duration: 1, ease: "power2.inOut", onUpdate: frame.apply }, 0)
            .to(q("[data-frame-img]"), { scale: 1, duration: 1, ease: "power2.inOut" }, 0)
            .to(q("[data-title]"), { yPercent: -40, autoAlpha: 0, duration: 0.5, ease: "power1.in" }, 0)
            .to(q("[data-fact]"), { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.3, ease: "power2.out" }, 0.9)
            .to(caps[0], { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }, 0.85);

          layers.forEach((layer, i) => {
            const at = 1.4 + i * 0.9;
            tl.to(caps[i], { autoAlpha: 0, y: -40, duration: 0.3, ease: "power1.in" }, at)
              .to(layer.box, { ...open, duration: 0.7, ease: "power2.inOut", onUpdate: layer.apply }, at)
              .fromTo(q("[data-layer-img]")[i + 1], { scale: 1.25 }, { scale: 1, duration: 0.9 }, at)
              .to(caps[i + 1], { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }, at + 0.45);
          });
          tl.to({}, { duration: 0.4 });

          return () => {
            frameEl.style.clipPath = "";
            layerEls.forEach((el) => (el.style.clipPath = ""));
          };
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-cream" aria-label="The villa">
      <div data-stage className="relative h-[calc(100svh-var(--frame)*2)] overflow-hidden rounded-[var(--radius-panel)]">
        <div data-title className="absolute inset-x-0 top-[10%] z-20 px-4 text-center md:top-[9%]">
          <h2 className="display text-[clamp(2.2rem,4.6vw,5rem)] text-ink">
            A sanctuary
            <br />
            <span className="text-bronze">in the rice fields</span>
          </h2>
        </div>
        <div className="absolute inset-x-0 bottom-[8%] z-20 px-4 text-center md:bottom-[7%]" data-title>
          <p className="caps text-muted">Ubud · Bali · Indonesia</p>
        </div>

        <div data-frame className="absolute inset-0 z-10 overflow-hidden bg-ink will-change-[clip-path]">
          {chapters.map((c, i) => (
            <div key={c.title} data-layer className="absolute inset-0 overflow-hidden">
              <div data-layer-img className="absolute inset-0 will-change-transform">
                <div data-frame-img={i === 0 ? "" : undefined} className="absolute inset-0 will-change-transform">
                  <Image src={c.image.src} alt={c.image.alt} fill sizes="100vw" className="object-cover" />
                </div>
              </div>
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/30" />

          <div className="absolute inset-x-0 bottom-36 mx-auto max-w-[1800px] px-4 text-cream md:bottom-32 md:px-10">
            <div className="relative h-[9rem] md:h-[11rem]">
              {chapters.map((c, i) => (
                <div key={c.title} data-cap className={`absolute inset-x-0 bottom-0 ${i < chapters.length - 1 ? "opacity-0" : ""}`}>
                  <h3 className="display max-w-4xl text-balance text-[clamp(2rem,5.4vw,5.4rem)]">{c.title}</h3>
                  <p className="mt-3 max-w-lg text-lg text-cream/80">{c.line}</p>
                </div>
              ))}
            </div>
          </div>

          <ul className="absolute inset-x-0 bottom-0 mx-auto grid max-w-[1800px] grid-cols-2 gap-x-4 gap-y-2 md:flex md:gap-x-6 md:flex-wrap md:justify-between border-t border-cream/20 px-4 py-5 text-cream md:px-10 md:py-7">
            {facts.map((f) => (
              <li key={f} data-fact className="caps flex items-center gap-3 md:whitespace-nowrap">
                <span className="size-1.5 shrink-0 rotate-45 bg-gold" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
