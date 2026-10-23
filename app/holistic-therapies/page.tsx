import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import MapEmbed from "@/components/page/MapEmbed";
import ParallaxImage from "@/components/motion/ParallaxImage";
import Reveal, { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import CtaBand from "@/components/layout/CtaBand";
import { img } from "@/content/img";
import { colonicFaq, spaPackage, therapies } from "@/content/places";
import { site } from "@/content/site";

const hero = img("bali-gh-fb-banner", "Massage at Gaia Holistic");

export const metadata: Metadata = {
  title: "Colonics & Massage at Gaia Holistic",
  description: "Colonic hydrotherapy by registered nurses, Balinese, hot stone, Lomi Lomi and lymphatic massage, infrared sauna and a 5-day detox spa package in Ubud town.",
  alternates: { canonical: "/holistic-therapies" },
  openGraph: { images: [hero.src] },
};

export default function TherapiesPage() {
  return (
    <>
      <PageHero
        title={"Gaia\nHolistic"}
        line="Colonic hydrotherapy and massage in Ubud town, ten minutes from the villa."
        image={hero}
        position="0% 50%"
      >
        <Button href={site.whatsapp}>Book on WhatsApp</Button>
      </PageHero>

      <section className="grid bg-cream lg:grid-cols-12" aria-label="Treatments and prices">
        <div className="px-4 py-16 md:px-10 md:py-20 lg:col-span-7 xl:px-16">
          <Reveal>
            <h2 className="display text-[clamp(2.4rem,4.6vw,4.8rem)]">Treatments</h2>
            <p className="mt-3 max-w-lg text-ink/65">Two registered nurses with midwifery diplomas, and in-house therapist Komang — in hotel spas since 2007.</p>
          </Reveal>
          <RevealGroup className="mt-10 border-t border-ink/15" stagger={0.05}>
            {therapies.map((t) => (
              <RevealItem key={t.name} className="grid grid-cols-12 items-baseline gap-3 border-b border-ink/15 py-4">
                <span className="display col-span-12 text-xl sm:col-span-6 md:text-2xl lg:col-span-12 xl:col-span-6">{t.name}</span>
                <span className="col-span-5 whitespace-nowrap text-sm text-muted sm:col-span-2 lg:col-span-5 xl:col-span-2">{t.time}</span>
                <span className="col-span-7 whitespace-nowrap text-right sm:col-span-4 lg:col-span-7 xl:col-span-4">IDR {t.price}</span>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="mt-4 text-sm text-muted">Lymphatic drainage requires two days&apos; notice.</p>
        </div>
        <div className="flex flex-col lg:col-span-5">
          <ParallaxImage image={img("colonics-bali", "Colonic hydrotherapy")} className="min-h-[40svh] flex-1" sizes="(min-width:1024px) 40vw, 100vw" />
          <div className="bg-gold p-8 text-ink md:p-12">
            <p className="display text-3xl md:text-4xl">{spaPackage.name}</p>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
              <span className="display whitespace-nowrap text-5xl sm:text-6xl">{spaPackage.price}</span>
              <span className="whitespace-nowrap text-ink/60 line-through">{spaPackage.was}</span>
            </p>
            <p className="caps mt-1 text-ink/70">{spaPackage.days} days</p>
            <ul className="mt-6 space-y-2 border-t border-ink/20 pt-5">
              {spaPackage.includes.map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-ink" />
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href={site.whatsapp} variant="dark">
                Reserve package
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="grid bg-ink text-cream lg:grid-cols-2" aria-label="Colonic questions">
        <div className="px-4 py-16 md:px-10 md:py-20 xl:px-16">
          <h2 className="display mb-8 text-[clamp(2.2rem,4vw,4rem)]">
            About <span className="text-gold">colonics</span>
          </h2>
          <Accordion dark items={colonicFaq.map((f) => ({ title: f.title, content: <p>{f.text}</p> }))} />
        </div>
        <MapEmbed src={site.clinicMap} title="Gaia Holistic clinic location" className="min-h-[60svh]" />
      </section>

      <CtaBand title="Restore, gently" line="Message us on WhatsApp to book a treatment or the 5-day spa package." image="bali-gaia5" />
    </>
  );
}
