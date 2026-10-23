import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/page/PageHero";
import RetreatIndex from "@/components/page/RetreatIndex";
import Marquee from "@/components/ui/Marquee";
import CtaBand from "@/components/layout/CtaBand";
import { img, imgFromSrc } from "@/content/img";
import { pastRetreats, pressNote } from "@/content/past-retreats";

const hero = img("betsy-hanson-nourish-you-singing-retreat-villa-gaia-bali-10", "Singing retreat at Villa Gaia");

export const metadata: Metadata = {
  title: "Past Retreats at Villa Gaia",
  description: "Yoga teacher trainings, breathwork, raw food chef certifications, women's circles and more — retreats hosted at Gaia Retreat Center, Ubud.",
  alternates: { canonical: "/past-retreats" },
  openGraph: { images: [hero.src] },
};

export default function PastRetreatsPage() {
  const rows = pastRetreats.map((r) => ({ ...r, images: r.images.map((s) => imgFromSrc(s, r.title)) }));
  const strip = rows.flatMap((r) => r.images.slice(0, 1)).slice(0, 18);
  return (
    <>
      <PageHero
        title={"Past\nRetreats"}
        line="Teacher trainings, breathwork, women's circles and raw food courses — hosted by facilitators from around the world."
        image={hero}
        facts={[
          { value: String(rows.length), label: "Retreats archived" },
          { value: "Top 5", label: "Eco hideaways · Phoenix" },
        ]}
      />
      <section className="bg-ink py-px" aria-label="Retreat moments">
        <Marquee speed={110}>
          {strip.map((im, i) => (
            <div key={im.src + i} className="relative mr-px h-[30vw] w-[24vw] shrink-0 overflow-hidden md:h-[18vw] md:w-[14vw]">
              <Image src={im.src} alt={im.alt} fill sizes="20vw" className="object-cover" />
            </div>
          ))}
        </Marquee>
      </section>
      <section className="bg-ink text-cream" aria-label="Retreat archive">
        <div className="mx-auto max-w-[1800px] px-4 pb-16 pt-12 md:px-10 md:pb-24">
          <p className="display mb-10 max-w-3xl text-[clamp(1.6rem,2.6vw,2.6rem)] leading-[1.15] text-cream/85">{pressNote}</p>
          <RetreatIndex rows={rows} />
        </div>
      </section>
      <CtaBand title="Host your retreat" line="Join the facilitators who return to Gaia year after year." image="bali-gaia5" />
    </>
  );
}
