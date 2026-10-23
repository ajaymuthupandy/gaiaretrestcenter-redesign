import Image from "next/image";
import Marquee from "@/components/ui/Marquee";
import { PlayButton } from "@/components/ui/Lightbox";
import type { Img } from "@/content/img";
import { site } from "@/content/site";

function Row({ images, reverse, speed }: { images: Img[]; reverse?: boolean; speed: number }) {
  return (
    <Marquee reverse={reverse} speed={speed}>
      {images.map((im, i) => (
        <div
          key={im.src + i}
          className="relative mr-px h-[34vw] shrink-0 overflow-hidden md:h-[19vw]"
          style={{ aspectRatio: `${Math.min(Math.max(im.width / im.height, 0.75), 1.6)}` }}
        >
          <Image src={im.src} alt={im.alt} fill sizes="(min-width:768px) 30vw, 55vw" className="object-cover" />
        </div>
      ))}
    </Marquee>
  );
}

export default function VisualTour({ top, bottom }: { top: Img[]; bottom: Img[] }) {
  return (
    <section className="relative overflow-hidden bg-ink" aria-label="Visual tour">
      <div className="flex flex-col gap-px">
        <Row images={top} speed={80} />
        <Row images={bottom} reverse speed={90} />
      </div>
      <div className="absolute inset-0 bg-ink/45 bg-[radial-gradient(ellipse_at_center,rgb(18_16_12/0.6),transparent_75%)]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-4 text-center text-cream">
        <h2 className="display text-[clamp(2.6rem,7vw,7.5rem)]">Visual tour</h2>
        <PlayButton id="TC1vpnroZjw" label="Watch the film" />
      </div>
      <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 px-4 py-5 text-cream md:px-10">
        <p className="caps text-cream/70">Certificate of Excellence · TripAdvisor</p>
        <p className="caps text-cream/70">Top 5 eco hideaways in Bali · Phoenix Magazine</p>
        <a href={site.social.tripadvisor} target="_blank" rel="noopener noreferrer" className="caps text-gold hover:text-gold-warm">
          Read our reviews →
        </a>
      </div>
    </section>
  );
}
