import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/page/PageHero";
import { ImageGrid, VideoStrip } from "@/components/page/Media";
import ParallaxImage from "@/components/motion/ParallaxImage";
import Reveal, { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import ScrubText from "@/components/motion/ScrubText";
import Button from "@/components/ui/Button";
import { Mark } from "@/components/ui/Brand";
import CtaBand from "@/components/layout/CtaBand";
import { img } from "@/content/img";
import { fmtIdr, fmtUsd, tmNotes, tmRates, tmSchedule, tmStructure, tmTeacher, tmTestimonials, tmVideos } from "@/content/retreats";
import { site } from "@/content/site";

const hero = img("michelle-alistoun-savasana", "Meditation circle with candles and a flower mandala");

export const metadata: Metadata = {
  title: "Transcendental Meditation Retreat in Bali",
  description: "Learn Transcendental Meditation on a 6-day all-inclusive retreat in Ubud with teacher I Wayan Sutrisna — yoga, massage, sound healing and temples.",
  alternates: { canonical: "/retreats/transcendental-meditation" },
  openGraph: { type: "website", siteName: site.name, images: [hero.src] },
};

export default function TMPage() {
  const teacher = img(tmTeacher.image, "TM teacher I Wayan Sutrisna");
  return (
    <>
      <PageHero
        title={"Transcendental\nMeditation"}
        line="Six days to learn a simple, effortless technique — twenty minutes, twice a day, for life."
        image={hero}
        facts={[
          { value: "6", label: "Days / 5 nights" },
          { value: "$1,695", label: "From, per person" },
          { value: "1:1", label: "Personal instruction" },
        ]}
      />

      <section className="bg-cream" aria-label="About TM">
        <div className="mx-auto max-w-[1800px] px-4 py-16 md:px-10 md:py-24">
          <ScrubText
            text="A silent mantra, practised sitting comfortably with eyes closed. No concentration, no effort — just deep rest for a busy mind."
            className="display max-w-[26ch] text-[clamp(2rem,4.4vw,4.6rem)] leading-[1.06]"
            highlight={["rest"]}
          />
        </div>
      </section>

      <section className="grid bg-ink text-cream lg:grid-cols-2" aria-label="Your teacher">
        <ParallaxImage image={teacher} className="min-h-[70svh]" sizes="(min-width:1024px) 50vw, 100vw" imgClassName="object-[60%_40%]" />
        <div className="flex flex-col justify-center px-4 py-16 md:px-10">
          <Reveal>
            <h2 className="display text-[clamp(2.4rem,4.4vw,4.6rem)]">
              I Wayan
              <br />
              <span className="text-gold">Sutrisna</span>
            </h2>
            <p className="mt-4 max-w-md text-lg text-cream/75">Balinese TM teacher in the lineage of Maharishi Mahesh Yogi.</p>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-px bg-cream/10 sm:grid-cols-2">
            {tmTeacher.facts.map((f) => (
              <RevealItem key={f} className="bg-ink p-5">
                <span className="mb-3 block size-1.5 rotate-45 bg-gold" />
                {f}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="bg-paper" aria-label="Programme">
        <RevealGroup className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {tmStructure.map((s) => (
            <RevealItem key={s.day} className="flex flex-col justify-start gap-8 bg-paper p-6 md:min-h-56 md:p-8">
              <Mark className="h-9 self-start text-gold" />
              <div>
                <h3 className="display text-2xl">{s.day}</h3>
                <p className="mt-1 text-ink/70">{s.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
        <div className="grid lg:grid-cols-12">
          <div className="px-4 py-16 md:px-10 lg:col-span-7 lg:py-20">
            <h2 className="display text-[clamp(2.2rem,4vw,4rem)]">A day at Gaia</h2>
            <ol className="mt-8 border-t border-ink/15">
              {tmSchedule.map((s) => (
                <li key={s.time} className="grid grid-cols-[5rem_1fr] items-baseline gap-4 border-b border-ink/15 py-3.5 md:grid-cols-[7rem_1fr]">
                  <span className="display text-xl text-bronze">{s.time}</span>
                  <span className="text-lg">{s.text}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-muted">Days 1–5. Timings may change; shared-room guests learn together.</p>
          </div>
          <div className="relative min-h-[60svh] lg:col-span-5">
            <Image src={img("breathe").src} alt="Breath and meditation by the pool" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-ink text-cream" aria-label="Rates">
        <div className="mx-auto flex max-w-[1800px] flex-wrap items-end justify-between gap-6 px-4 pb-10 pt-16 md:px-10 md:pt-24">
          <h2 className="display text-[clamp(2.6rem,5vw,5.4rem)]">
            Rates <span className="text-gold">2026</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button href={site.forms.tm}>Book your place</Button>
            <Button href={`mailto:${site.email}?subject=Transcendental%20Meditation%20Retreat`} variant="ghost-light">
              Email us
            </Button>
          </div>
        </div>
        <RevealGroup className="grid gap-px bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
          {tmRates.map((r) => (
            <RevealItem key={r.room + r.type} className="flex flex-col justify-between gap-8 bg-ink-2 p-6 sm:min-h-64 md:p-8">
              <div>
                <h3 className="display text-2xl md:text-3xl lg:min-h-[2lh]">{r.room}</h3>
                <p className="caps mt-2 text-gold">{r.type} room</p>
              </div>
              <div>
                <p className="display text-3xl md:text-4xl">{fmtUsd(r.usd)}</p>
                <p className="mt-1 text-sm text-cream/60 sm:min-h-[2lh]">
                  {fmtIdr(r.idr)}
                  {r.ppUsd ? <span className="block">{fmtUsd(r.ppUsd)} per person</span> : null}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
        <ul className="mx-auto flex max-w-[1800px] flex-wrap gap-x-10 gap-y-3 px-4 py-8 text-cream/70 md:px-10">
          {tmNotes.map((n) => (
            <li key={n} className="flex items-center gap-3">
              <span className="size-1.5 rotate-45 bg-gold" />
              {n}
            </li>
          ))}
        </ul>
        <VideoStrip ids={tmVideos} title="TM video" />
      </section>

      <section className="grid bg-cream lg:grid-cols-2" aria-label="Guest stories">
        <div className="flex flex-col justify-center px-4 py-16 md:px-10">
          <span className="display text-8xl leading-[0.5] text-gold">“</span>
          <blockquote className="display mt-4 text-[clamp(1.6rem,2.8vw,2.8rem)] leading-[1.15]">
            My diary covers 5 days of TM journey at Gaia Retreat Center…
          </blockquote>
          <a
            href="https://alexandereastman.com/read/a-journey-into-transcendental-meditation/"
            target="_blank"
            rel="noopener noreferrer"
            className="caps mt-6 text-bronze hover:text-ink"
          >
            Alex Eastman · Read the diary →
          </a>
        </div>
        <ImageGrid cols={2} images={[...tmTestimonials.map((t) => img(t, "Guest review")), img("img-20180921-140939-181", "Meditation")]} />
      </section>

      <CtaBand title="Find your stillness" line="2026 dates are open. Tell us when you'd like to come." image="more-mindful-woman-window-1080x675" />
    </>
  );
}
