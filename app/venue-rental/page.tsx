import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page/PageHero";
import { ImageGrid, VideoStrip } from "@/components/page/Media";
import ParallaxImage from "@/components/motion/ParallaxImage";
import Reveal, { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import ScrubText from "@/components/motion/ScrubText";
import Marquee from "@/components/ui/Marquee";
import Button from "@/components/ui/Button";
import { Mark } from "@/components/ui/Brand";
import CtaBand from "@/components/layout/CtaBand";
import { img } from "@/content/img";
import { facilitators, venueExtras, venueFacts, venueIncluded, venueTestimonials, venueVideos } from "@/content/places";
import { site } from "@/content/site";

const hero = img("ashtanga-yoga-retreat-by-the-pool-gaia-retreat-center-ubud-bali", "Yoga retreat by the pool");

export const metadata: Metadata = {
  title: "Private Retreat Villa Rental in Ubud",
  description: "Rent the whole of Villa Gaia for your yoga retreat, teacher training or workshop — 8 bedrooms for 16–18 guests, open-air shala, pool, sauna and plant-based catering.",
  alternates: { canonical: "/venue-rental" },
  openGraph: { images: [hero.src] },
};

/** Reviewer names, as given in each review graphic's file name. */
const reviewers: Record<string, string> = {
  "naima-woodson-review-villa-gaia-ubud-bali": "Naima Woodson",
  "melissa-ghattas-review-5-elements-retreat": "Melissa Ghattas",
  "uma-spender-testimonial": "Uma Spender",
  "david-magone-testimonial": "David Magone",
  "mary-jelkovsky-villa-gaia-retreat-bali": "Mary Jelkovsky",
  "ksenia-villa-gaia-retreat-ubud-bali-review": "Ksenia",
  "dina-review-villa-gaia-bali": "Dina",
  "serge-300hr-ytt-testimonial-bali": "Serge",
};

const mosaic = [
  { n: "yoga-mats-bolsters-laid-out-at-villa-gaia", c: "col-span-2 row-span-2" },
  { n: "gaia-retreat-center-ubud-bali-jungle-view", c: "" },
  { n: "gaia-retreat-center-dining-area", c: "" },
  { n: "bbwretreat6", c: "" },
  { n: "terrace-suite-gaia-retreat-center-bali-front-view", c: "" },
];

export default function VenuePage() {
  return (
    <>
      <PageHero
        title={"Your Retreat,\nOur Villa"}
        line="The whole of Villa Gaia for group retreats, trainings and workshops — and a team who will design the sacred space with you."
        image={hero}
      >
        <Button href={site.forms.venue}>Check availability</Button>
        <Button href="/docs/gaia-menu.pdf" variant="ghost-light">
          Menu (PDF)
        </Button>
      </PageHero>

      <RevealGroup className="grid grid-cols-2 gap-px bg-ink/10 md:grid-cols-3 xl:grid-cols-6" aria-label="Venue at a glance">
        {venueFacts.map((f) => (
          <RevealItem key={f.label} className="bg-cream px-5 py-8 md:px-8 md:py-10">
            <p className="display text-5xl text-bronze md:text-6xl">{f.value}</p>
            <p className="caps mt-2 text-muted">{f.label}</p>
          </RevealItem>
        ))}
      </RevealGroup>

      <section className="grid auto-rows-[38vw] grid-cols-2 gap-px bg-ink md:auto-rows-[24vw] md:grid-cols-4" aria-label="The space">
        {mosaic.map((m) => {
          const im = img(m.n);
          return (
            <div key={m.n} className={`relative overflow-hidden ${m.c}`}>
              <Image src={im.src} alt={im.alt || "Villa Gaia"} fill sizes="50vw" className="object-cover transition-transform duration-[1.6s] hover:scale-105" />
            </div>
          );
        })}
      </section>

      <section className="grid bg-paper lg:grid-cols-2" aria-label="What's included">
        <div className="px-4 py-16 md:px-10 md:py-20 xl:px-16">
          <ScrubText text="Everything included, so you can simply teach." className="display text-[clamp(2.2rem,4vw,4.2rem)] leading-[1.04]" />
          <ul className="mt-10 border-t border-ink/15">
            {venueIncluded.map((v) => (
              <li key={v} className="flex gap-4 border-b border-ink/15 py-3.5 text-lg">
                <span aria-hidden className="mt-3 size-1.5 shrink-0 rotate-45 bg-gold" />
                {v}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col bg-ink text-cream">
          <ParallaxImage image={img("img-0003", "Yoga mats laid out in the shala")} className="min-h-[46svh] flex-1" sizes="50vw" />
          <div className="px-4 py-12 md:px-10 xl:px-16">
            <h2 className="display text-3xl md:text-4xl">Extras</h2>
            <dl className="mt-6 border-t border-cream/15">
              {venueExtras.map((e) => (
                <div key={e.name} className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-b border-cream/15 py-3.5">
                  <dt>{e.name}</dt>
                  <dd className="text-right text-cream/65">{e.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-sm text-cream/65">
              Bookings are confirmed by deposit. See{" "}
              <Link href="/terms" className="underline decoration-cream/30 underline-offset-4 transition-colors hover:text-gold">
                terms
              </Link>{" "}
              for payment plans and postponements.
            </p>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-ink py-10 text-cream" aria-label="Facilitators who have hosted at Gaia">
        <Marquee speed={70}>
          {facilitators.map((f) => (
            <span key={f} className="display flex items-center gap-10 whitespace-nowrap pr-10 text-[clamp(2rem,4vw,4rem)]">
              {f}
              <Mark className="h-6 text-gold md:h-8" />
            </span>
          ))}
        </Marquee>
      </section>

      <section className="bg-cream" aria-label="Retreat leader reviews">
        <div className="mx-auto flex max-w-[1800px] flex-wrap items-end justify-between gap-6 px-4 pb-10 pt-16 md:px-10 md:pt-20">
          <Reveal>
            <h2 className="display text-[clamp(2.4rem,4.6vw,4.8rem)]">
              Loved by <span className="text-bronze">retreat leaders</span>
            </h2>
          </Reveal>
        </div>
        <ImageGrid images={venueTestimonials.map((t, i) => img(t, `Retreat leader review by ${reviewers[t] ?? `guest ${i + 1}`} (${i + 1} of ${venueTestimonials.length})`))} />
      </section>

      <section className="bg-ink" aria-label="Venue videos">
        <VideoStrip ids={venueVideos} title="Venue video" />
      </section>

      <CtaBand title="Host with us" line="Tell us about your group and dates — we'll send availability and a tailored quote." image="bali-gaia5" />
    </>
  );
}
