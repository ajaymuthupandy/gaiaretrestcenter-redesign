"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Img } from "@/content/img";

type Media = { kind: "image"; images: Img[]; index: number } | { kind: "video"; id: string };

const Ctx = createContext<{ open: (m: Media) => void }>({ open: () => {} });
export const useLightbox = () => useContext(Ctx);

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [media, setMedia] = useState<Media | null>(null);
  const close = useCallback(() => setMedia(null), []);
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const isOpen = media !== null;

  const open = useCallback((m: Media) => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setMedia(m);
  }, []);

  // Move focus into the dialog on open; hand it back to the opener on close.
  useEffect(() => {
    if (isOpen) {
      closeBtn.current?.focus({ preventScroll: true });
      return;
    }
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }, [isOpen]);

  const step = useCallback((d: number) => {
    setMedia((m) => (m && m.kind === "image" ? { ...m, index: (m.index + d + m.images.length) % m.images.length } : m));
  }, []);

  useEffect(() => {
    if (!media) return;
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab" && dialog.current) {
        const els = Array.from(dialog.current.querySelectorAll<HTMLElement>("button, iframe, a[href]"));
        if (!els.length) return;
        const i = els.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          els[els.length - 1].focus();
        } else if (!e.shiftKey && (i === -1 || i === els.length - 1)) {
          e.preventDefault();
          els[0].focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [media, close, step]);

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {media && (
          <motion.div
            ref={dialog}
            role="dialog"
            aria-modal="true"
            aria-label={media.kind === "video" ? "Video" : "Image gallery"}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm md:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex size-12 items-center justify-center rounded-full border border-cream/30 text-cream transition hover:bg-cream hover:text-ink md:right-8 md:top-8"
            >
              <svg viewBox="0 0 24 24" className="size-5" stroke="currentColor" strokeWidth="1.2" fill="none">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
            {media.kind === "image" && media.images.length > 1 && (
              <p aria-live="polite" className="caps absolute left-4 top-4 z-10 flex h-12 items-center !text-[0.68rem] text-cream/70 md:left-8 md:top-8">
                {media.index + 1} / {media.images.length}
              </p>
            )}
            {media.kind === "video" ? (
              <motion.div
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="aspect-video w-full max-w-6xl overflow-hidden bg-black"
                onClick={(e) => e.stopPropagation()}
              >
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${media.id}?autoplay=1&rel=0`}
                  title="Gaia Retreat Center video"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="size-full"
                />
              </motion.div>
            ) : (
              <div className="relative h-full w-full" onClick={(e) => e.stopPropagation()}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={media.index}
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                  >
                    {/* Never upscale: the image is capped at its natural size, then scaled down to fit. */}
                    <Image
                      src={media.images[media.index].src}
                      alt={media.images[media.index].alt}
                      width={media.images[media.index].width}
                      height={media.images[media.index].height}
                      sizes={`(max-width: ${media.images[media.index].width}px) 100vw, ${media.images[media.index].width}px`}
                      className="h-auto max-h-full max-w-full object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
                {media.images.length > 1 && (
                  <>

                    {[-1, 1].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => step(d)}
                        aria-label={d < 0 ? "Previous" : "Next"}
                        className={`absolute top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/30 text-cream transition hover:bg-cream hover:text-ink ${d < 0 ? "left-0" : "right-0"}`}
                      >
                        <svg viewBox="0 0 24 24" className={`size-5 ${d < 0 ? "rotate-180" : ""}`} stroke="currentColor" strokeWidth="1.2" fill="none">
                          <path d="M4 12h15M13 6l6 6-6 6" />
                        </svg>
                      </button>
                    ))}
                  </>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

/** Clickable image tile that opens the gallery lightbox. */
export function LightboxImage({
  images,
  index,
  className = "",
  sizes = "33vw",
}: {
  images: Img[];
  index: number;
  className?: string;
  sizes?: string;
}) {
  const { open } = useLightbox();
  const image = images[index];
  return (
    <button
      type="button"
      onClick={() => open({ kind: "image", images, index })}
      className={`group relative block overflow-hidden bg-ink-2 ${className}`}
      aria-label={`Open image${image.alt ? `: ${image.alt}` : ""}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
      />
      <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" />
    </button>
  );
}

/** Round play button that opens a YouTube video in the lightbox. */
export function PlayButton({ id, label = "Play video", className = "" }: { id: string; label?: string; className?: string }) {
  const { open } = useLightbox();
  return (
    <button
      type="button"
      onClick={() => open({ kind: "video", id })}
      className={`group inline-flex items-center gap-4 text-cream ${className}`}
    >
      <span className="relative flex size-16 items-center justify-center rounded-full border border-cream/50 transition-all duration-500 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold group-hover:text-ink md:size-20">
        <svg viewBox="0 0 24 24" className="ml-1 size-5" fill="currentColor">
          <path d="M7 4.5v15l13-7.5z" />
        </svg>
      </span>
      <span className="caps">{label}</span>
    </button>
  );
}
