"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useState, type MouseEvent } from "react";
import { useLightbox } from "@/components/ui/Lightbox";
import { Arrow } from "@/components/ui/Button";
import { Mark } from "@/components/ui/Brand";
import type { Img } from "@/content/img";

export type IndexRow = { title: string; dates?: string; facilitator?: string; blurb: string; images: Img[]; video?: string; link?: string };

/** Editorial index of past retreats; hovering floats a preview, clicking opens the photos. */
export default function RetreatIndex({ rows }: { rows: IndexRow[] }) {
  const { open } = useLightbox();
  const [hover, setHover] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26 });
  const sy = useSpring(y, { stiffness: 220, damping: 26 });

  // Float the 240px-tall preview above-right of the cursor so it never covers the hovered title (below it near the viewport top).
  const onMove = (e: MouseEvent) => {
    x.set(e.clientX + 24);
    y.set(e.clientY > 280 ? e.clientY - 264 : e.clientY + 32);
  };

  const preview = hover !== null ? rows[hover].images[0] : undefined;

  return (
    <div className="relative" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-30 hidden h-60 w-48 overflow-hidden lg:block"
        style={{ x: sx, y: sy }}
        animate={{ opacity: preview ? 1 : 0, scale: preview ? 1 : 0.85 }}
        transition={{ duration: 0.35 }}
      >
        {preview && <Image src={preview.src} alt="" fill sizes="200px" className="object-cover" />}
      </motion.div>

      <ol className="border-t border-cream/15">
        {rows.map((r, i) => {
          const clickable = r.images.length > 0 || r.video;
          const act = () => {
            if (r.images.length) open({ kind: "image", images: r.images, index: 0 });
            else if (r.video) open({ kind: "video", id: r.video });
          };
          return (
            <li key={r.title + i} onMouseEnter={() => setHover(i)} className="border-b border-cream/15">
              <div className="grid grid-cols-12 items-start gap-x-4 gap-y-2 py-6 md:py-7">
                <Mark className="col-span-2 mt-1 h-5 text-gold/70 md:col-span-1 md:mt-2" />
                <div className="col-span-10 md:col-span-6">
                  <h3 className="display text-2xl md:text-[2rem]">
                    {clickable ? (
                      <button type="button" onClick={act} className="text-left transition-colors duration-300 hover:text-gold">
                        {r.title}
                      </button>
                    ) : (
                      r.title
                    )}
                  </h3>
                  <p className="mt-2 max-w-xl text-cream/60">{r.blurb}</p>
                </div>
                <div className="col-span-10 col-start-3 text-cream/70 md:col-span-3 md:col-start-auto">
                  {r.facilitator && <p>{r.facilitator}</p>}
                  {r.dates && <p className="text-sm text-gold">{r.dates}</p>}
                </div>
                <div className="col-span-10 col-start-3 flex items-center gap-3 md:col-span-2 md:col-start-auto md:justify-end">
                  {r.images.length > 0 && (
                    <button type="button" onClick={act} className="caps -my-3 inline-flex min-h-11 min-w-11 items-center justify-center !text-[0.75rem] text-cream/70 hover:text-gold">
                      {r.images.length} {r.images.length === 1 ? "photo" : "photos"}
                    </button>
                  )}
                  {r.video && (
                    <button type="button" onClick={() => open({ kind: "video", id: r.video! })} className="caps -my-3 inline-flex min-h-11 min-w-11 items-center justify-center !text-[0.75rem] text-cream/70 hover:text-gold">
                      Video
                    </button>
                  )}
                  {r.link && (
                    <a href={r.link} target="_blank" rel="noopener noreferrer" aria-label={`${r.title} website`} className="flex size-11 items-center justify-center rounded-full border border-cream/25 hover:border-gold hover:text-gold">
                      <Arrow className="-rotate-45" />
                    </a>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
