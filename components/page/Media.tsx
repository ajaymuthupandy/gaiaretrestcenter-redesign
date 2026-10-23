"use client";

import Image from "next/image";
import { useLightbox, LightboxImage } from "@/components/ui/Lightbox";
import type { Img } from "@/content/img";

export type Video = string | { id: string; title: string };

/** Edge-to-edge row of YouTube thumbnails that open in the lightbox. Titled videos get a visible caption. */
export function VideoStrip({ ids, title }: { ids: Video[]; title?: string }) {
  const { open } = useLightbox();
  return (
    <div className="grid grid-cols-2 gap-px bg-cream/10 md:grid-cols-4">
      {ids.map((v, i) => {
        const { id, title: caption } = typeof v === "string" ? { id: v, title: undefined } : v;
        return (
          <button
            key={id}
            type="button"
            onClick={() => open({ kind: "video", id })}
            className="group relative aspect-video overflow-hidden bg-ink"
            aria-label={caption ? `Play video: ${caption}` : `Play ${title ?? "video"} ${i + 1}`}
          >
            <Image
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              fill
              sizes="(min-width:768px) 25vw, 50vw"
              className="object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-14 items-center justify-center rounded-full border border-cream/60 text-cream backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                <svg viewBox="0 0 24 24" className="ml-0.5 size-4" fill="currentColor">
                  <path d="M7 4.5v15l13-7.5z" />
                </svg>
              </span>
            </span>
            {caption && (
              <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-ink/85 to-transparent px-3 pb-2 pt-8 text-left text-sm text-cream/90 md:px-4 md:pb-3">
                {caption}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/** Flush square grid of image testimonials / photos opening in the lightbox. */
export function ImageGrid({ images, cols = 4, square = true }: { images: Img[]; cols?: 2 | 3 | 4; square?: boolean }) {
  const colCls = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-4" }[cols];
  return (
    <div className={`grid grid-cols-2 content-start gap-px self-start bg-ink/10 ${colCls}`}>
      {images.map((im, i) => (
        <LightboxImage key={im.src} images={images} index={i} className={square ? "aspect-square" : "aspect-[4/3]"} sizes={`(min-width:768px) ${Math.round(100 / cols)}vw, 50vw`} />
      ))}
    </div>
  );
}
