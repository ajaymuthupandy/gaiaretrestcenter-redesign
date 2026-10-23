import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page/PageHero";
import QuoteScene from "@/components/home/QuoteScene";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Arrow } from "@/components/ui/Button";
import CtaBand from "@/components/layout/CtaBand";
import { img } from "@/content/img";
import { site } from "@/content/site";

const hero = img("ashtangis-by-the-pool-at-villa-gaia", "Guests relaxing on loungers by the jungle pool at Villa Gaia");

export const metadata: Metadata = {
  title: "Signature Retreats: Detox, Yoga & TM",
  description: "Two all-inclusive signature retreats at Villa Gaia, Ubud: Detox & Yoga (3–10 days) and Transcendental Meditation (6 days). Arrive any day.",
  alternates: { canonical: "/retreats" },
  openGraph: { type: "website", siteName: site.name, images: [hero.src] },
};

const cards = [
  {
    title: "Detox & Yoga",
    line: "Deep or light cleanse · daily yoga · colonics · massage",
    meta: ["3, 5, 7 or 10 days", "from USD 780"],
    href: "/retreats/detox",
    image: img("4b8ca3148ca541bdadc687648eeff50a", "Cold-pressed juices"),
  },
  {
    title: "Transcendental Meditation",
    line: "Personal TM instruction · yoga · sound healing · temple",
    meta: ["6 days", "from USD 1,695"],
    href: "/retreats/transcendental-meditation",
    image: img("wayan-tm", "TM teacher I Wayan Sutrisna"),
  },
];

export default function RetreatsPage() {
  return (
    <>
      <PageHero
        title={"Signature\nRetreats"}
        line="All-inclusive and personalised. Arrive any day, subject to room availability."
        image={hero}
        facts={[
          { value: "12", label: "Years of retreats" },
          { value: "2", label: "Signature programmes" },
          { value: "365", label: "Days a year" },
        ]}
      />
      <RevealGroup className="grid gap-px bg-ink md:grid-cols-2">
        {cards.map((c) => (
          <RevealItem key={c.href}>
            <Link href={c.href} className="group relative block h-[85svh] min-h-[560px] overflow-hidden text-cream">
              <Image src={c.image.src} alt={c.image.alt} fill sizes="50vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/20" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
                <h2 className="display break-words text-[clamp(1.9rem,8vw,4.8rem)] md:text-[clamp(2.4rem,4.4vw,4.8rem)]">{c.title}</h2>
                <p className="mt-3 text-lg text-cream/80">{c.line}</p>
                <div className="mt-6 flex items-center justify-between gap-4 border-t border-cream/20 pt-5">
                  <span className="caps !text-[0.8rem] text-gold md:!text-xs">
                    {c.meta[0]} <span className="whitespace-nowrap">— {c.meta[1]}</span>
                  </span>
                  <span className="flex size-14 items-center justify-center rounded-full border border-cream/40 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                    <Arrow className="size-5" />
                  </span>
                </div>
              </div>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
      <QuoteScene
        image={img("sunrise-in-bali-villa-giaa", "Sunrise over the jungle at Villa Gaia")}
        quote="Health is a state of complete harmony of the body, mind and spirit."
        by="B.K.S. Iyengar"
      />
      <CtaBand />
    </>
  );
}
