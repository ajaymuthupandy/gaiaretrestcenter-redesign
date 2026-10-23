"use client";

import { useRef, useState } from "react";

/**
 * Google Maps iframe behind a click-to-activate shield. Without it, wheel events over the map go
 * to the iframe: Google dims it with a "ctrl + scroll" overlay and the page scroll skips Lenis.
 */
export default function MapEmbed({ src, title, className = "" }: { src: string; title: string; className?: string }) {
  const [active, setActive] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  return (
    <div
      className={`relative ${className}`}
      onMouseLeave={() => setActive(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActive(false);
      }}
    >
      <iframe ref={frame} src={src} title={title} loading="lazy" className="absolute inset-0 size-full border-0 grayscale-[0.6] sepia-[0.25]" />
      {!active && (
        <button
          type="button"
          onClick={() => {
            setActive(true);
            frame.current?.focus();
          }}
          className="group absolute inset-0 flex cursor-pointer items-end justify-center pb-14"
          aria-label="Interact with the map"
        >
          <span className="caps rounded-full bg-ink/80 px-5 py-2.5 !text-[0.68rem] text-cream opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
            Click to explore the map
          </span>
        </button>
      )}
    </div>
  );
}
