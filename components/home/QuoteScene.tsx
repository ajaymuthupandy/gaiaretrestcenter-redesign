import ParallaxImage from "@/components/motion/ParallaxImage";
import ScrubText from "@/components/motion/ScrubText";
import type { Img } from "@/content/img";

export default function QuoteScene({ image, quote, by }: { image: Img; quote: string; by: string }) {
  return (
    <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden bg-ink text-cream">
      <ParallaxImage image={image} className="!absolute inset-0 -z-10" amount={22} zoom />
      <div className="absolute inset-0 -z-10 bg-ink/45" />
      <figure className="mx-auto max-w-[1500px] px-4 py-24 text-center md:px-10">
        <span className="display block text-[clamp(5rem,12vw,11rem)] leading-[0.5] text-gold">“</span>
        <blockquote>
          <ScrubText text={quote} className="display mx-auto max-w-[24ch] text-balance text-[clamp(2rem,5vw,5.2rem)] leading-[1.06]" />
        </blockquote>
        <figcaption className="caps mt-8 !text-sm text-cream/80 md:!text-base">{by}</figcaption>
      </figure>
    </section>
  );
}
