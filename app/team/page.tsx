import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/page/PageHero";
import ScrubText from "@/components/motion/ScrubText";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import CtaBand from "@/components/layout/CtaBand";
import { img } from "@/content/img";
import { team } from "@/content/places";

const hero = img("team-gaia-retreat-bali-staff-1", "Team Gaia in front of the jungle");

export const metadata: Metadata = {
  title: "Meet Team Gaia",
  description: "The Balinese team behind Gaia Retreat Center — retreat coordination, our head chefs, housekeeping, massage and transport.",
  alternates: { canonical: "/team" },
  openGraph: { images: [hero.src] },
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        title={"Team\nGaia"}
        line="The Balinese family who cook, care, drive, fix and pamper — the heart of every retreat."
        image={hero}
        position="50% 45%"
      />
      <RevealGroup className="grid grid-cols-2 gap-px bg-ink md:grid-cols-4" stagger={0.06} aria-label="Our team">
        {team.map((t) => {
          const im = img(t.image, `${t.name}, ${t.role}`);
          return (
            <RevealItem key={t.image} className="group relative aspect-[3/4] overflow-hidden text-cream">
              <Image
                src={im.src}
                alt={im.alt}
                fill
                sizes="(min-width:768px) 25vw, 50vw"
                className="object-cover object-top grayscale-[0.35] transition-all duration-[1.2s] group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-6">
                <h2 className="display text-2xl md:text-3xl">{t.name}</h2>
                <p className="mt-1 text-sm text-gold md:text-base">{t.role}</p>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
      <section className="bg-cream" aria-label="Thank you">
        <div className="mx-auto max-w-[1800px] px-4 py-16 md:px-10 md:py-24">
          <ScrubText
            text="Thank you for choosing to retreat, rejuvenate and restore with us."
            className="display max-w-[22ch] text-[clamp(2.2rem,5vw,5.2rem)] leading-[1.04]"
            highlight={["retreat,", "rejuvenate", "restore"]}
          />
        </div>
      </section>
      <CtaBand image="staff-1-gaia-retreat-center-ubud-bali" />
    </>
  );
}
