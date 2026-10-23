import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/page/PageHero";
import { ImageGrid } from "@/components/page/Media";
import Reveal, { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import CtaBand from "@/components/layout/CtaBand";
import { img } from "@/content/img";
import { activities } from "@/content/places";

const hero = img("inner-goddess-holistic-retreat-at-gaia-retreat-center-in-bali-tirta-empul-holy-w", "Tirta Empul holy water temple");

export const metadata: Metadata = {
  title: "Activities & Excursions in Ubud",
  description: "Temple visits, holy water purification, waterfalls, Kecak dance and Balinese flower offering classes — optional excursions during your stay at Villa Gaia.",
  alternates: { canonical: "/activities" },
  openGraph: { images: [hero.src] },
};

const canangGallery: [string, string][] = [
  ["canang-sari-class-villa-gaia-bali", "Overhead view of a Canang Sari class — guests weaving palm-leaf offerings beside a flower-petal mandala"],
  ["devi-canang-sari-3", "Guests on floor cushions learning to make Balinese offerings from their teacher"],
  ["flower-mandala-gaia-retreat-center-bali", "Two of the Gaia team laying a purple-petal flower mandala on the villa floor"],
  ["guning-kawi-tampak-siring-morgan-webert-retreat", "Retreat guests in yellow temple sarongs on the steps at Gunung Kawi, Tampaksiring"],
];

export default function ActivitiesPage() {
  return (
    <>
      <PageHero
        title={"Activities\n& Trips"}
        line="Temples, holy springs and waterfalls — Bali's sacred side, a short drive from the villa."
        image={hero}
      />

      <RevealGroup className="grid gap-px bg-ink sm:grid-cols-2 lg:grid-cols-3" aria-label="Excursions">
        {activities.map((a) => {
          const im = img(a.image, a.name);
          return (
            <RevealItem key={a.name} className="group relative aspect-[4/5] overflow-hidden text-cream lg:aspect-square">
              <Image src={im.src} alt={im.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 lg:p-6 xl:p-8">
                <h2 className="display text-3xl md:text-[2.4rem] lg:text-3xl xl:text-[2.4rem]">{a.name}</h2>
                <div className="mt-3 flex flex-wrap justify-between gap-2 border-t border-cream/20 pt-3">
                  <span className="text-cream/75">{a.detail}</span>
                  <span className="text-gold">{a.price} pp</span>
                </div>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>

      <section className="grid bg-cream lg:grid-cols-2" aria-label="Canang Sari class">
        <div className="flex flex-col justify-center px-4 py-16 md:px-10 xl:px-20">
          <Reveal>
            <h2 className="display text-[clamp(2.4rem,4.4vw,4.6rem)]">
              Make a <span className="text-bronze">Canang Sari</span>
            </h2>
            <p className="mt-4 max-w-md text-lg text-ink/70">
              Learn to weave Bali&apos;s daily flower offering with Devi and Daisy, right at the villa. Props included, pay in cash on the day.
            </p>
            <p className="mt-6 max-w-md text-ink/60">
              Our Tirta Empul and Gunung Kawi trip includes a visit to the Cahaya Mutiara (Shiny Pearl) Foundation, a local disability charity.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="dark">
                Add to your stay
              </Button>
            </div>
          </Reveal>
        </div>
        <ImageGrid
          cols={2}
          square={false}
          images={canangGallery.map(([n, alt]) => img(n, alt))}
        />
      </section>

      <CtaBand title="Explore Ubud" line="Excursions can be booked on arrival or arranged ahead with your retreat." image="guning-kawi-meditation-chambers" />
    </>
  );
}
