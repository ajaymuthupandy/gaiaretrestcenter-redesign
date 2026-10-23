"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import type { Img } from "@/content/img";

type Props = {
  image: Img;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** travel distance in % of the image height */
  amount?: number;
  /** extra zoom-out as it scrolls through */
  zoom?: boolean;
};

export default function ParallaxImage({
  image,
  className = "",
  imgClassName = "",
  // Default callers are full-bleed: a cover-cropped landscape image on a portrait phone needs ~2.5x the width.
  sizes = "(max-aspect-ratio: 3/4) 250vw, 100vw",
  priority,
  amount = 12,
  zoom = false,
}: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !inner.current) return;
      gsap.fromTo(
        inner.current,
        { yPercent: -amount / 2, scale: zoom ? 1.18 : 1 },
        {
          yPercent: amount / 2,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className={`relative overflow-hidden ${className}`}>
      <div ref={inner} className="absolute -inset-y-[10%] inset-x-0 will-change-transform">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${imgClassName}`}
        />
      </div>
    </div>
  );
}
