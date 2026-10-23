import Image from "next/image";
import ScrubText from "@/components/motion/ScrubText";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Mark } from "@/components/ui/Brand";
import { img } from "@/content/img";

const pillars = [
  {
    title: "Pay it forward",
    line: "A share of every stay supports Be Organic, Bali Angels and Imagine Bali.",
    image: img("flower-mandala-at-gaia-retreat-center-in-bali", "Flower mandala at Gaia Retreat Center"),
  },
  {
    title: "Grown nearby",
    line: "Plant-based meals and therapies, locally sourced and fairly priced.",
    image: img("breakfast-at-gaia-retreat-center-ubud-bali", "Breakfast at Gaia Retreat Center"),
  },
  {
    title: "Plastic-free",
    line: "Coconut glass straws, refills and eco gift products — Bali deserves it.",
    image: img("coconut-glass-straw-gaia", "Drinking from a coconut with a glass straw"),
  },
];

export default function Mission() {
  return (
    <section className="relative overflow-hidden bg-forest text-cream" aria-label="Our mission">
      <Mark className="animate-spin-slow pointer-events-none absolute -right-[12vw] -top-[10vw] h-[46vw] text-cream/[0.04]" />
      <div className="relative mx-auto max-w-[1800px] px-4 pb-16 pt-20 md:px-10 md:pb-20 md:pt-28">
        <ScrubText
          as="h2"
          className="display max-w-[22ch] text-[clamp(2rem,4.6vw,4.9rem)] leading-[1.05]"
          text="Twelve years of retreats, one belief — our profit is in your health and happiness."
          highlight={["health", "happiness"]}
        />
      </div>
      <RevealGroup className="grid gap-px bg-cream/10 md:grid-cols-3">
        {pillars.map((p) => (
          <RevealItem key={p.title} className="group relative aspect-[4/5] overflow-hidden bg-forest md:aspect-[3/4]">
            <Image
              src={p.image.src}
              alt={p.image.alt}
              fill
              sizes="(min-width:768px) 33vw, 100vw"
              className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <h3 className="display text-3xl md:text-4xl">{p.title}</h3>
              <p className="mt-2 max-w-xs text-cream/80">{p.line}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
