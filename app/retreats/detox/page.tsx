import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/page/PageHero";
import PackageExplorer from "@/components/page/PackageExplorer";
import { ImageGrid, VideoStrip } from "@/components/page/Media";
import Reveal, { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import ScrubText from "@/components/motion/ScrubText";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import CtaBand from "@/components/layout/CtaBand";
import { img } from "@/content/img";
import { cleanses, detoxGuidance, detoxIncluded, detoxPackages, detoxTestimonials, detoxVideos } from "@/content/retreats";
import { site } from "@/content/site";

const hero = img("img-0016", "Overlooking the rice terraces of Ubud");

export const metadata: Metadata = {
  title: "Bali Detox & Yoga Retreat",
  description: "3, 5, 7 or 10-day all-inclusive detox and yoga retreats in Ubud — deep or light cleanse, colonics, massage, sauna and daily yoga. Arrive any day.",
  alternates: { canonical: "/retreats/detox" },
  openGraph: { type: "website", siteName: site.name, images: [hero.src] },
};

export default function DetoxPage() {
  const pkgImages = Object.fromEntries(detoxPackages.map((p) => [p.days, img(p.image, `${p.days} day detox & yoga retreat`)]));
  return (
    <>
      <PageHero
        title={"Detox\n& Yoga"}
        line="Reset body and mind with juices, daily yoga, colonics and Balinese massage. Check in any day in 2026."
        image={hero}
        facts={[
          { value: "3–10", label: "Days" },
          { value: "$780", label: "From, per person" },
          { value: "All", label: "Inclusive" },
        ]}
      />

      <section className="grid md:grid-cols-2" aria-label="Two ways to cleanse">
        {cleanses.map((c, i) => {
          const im = img(c.image, c.name);
          return (
            <div key={c.name} className="group relative min-h-[70svh] overflow-hidden bg-ink text-cream">
              <Image src={im.src} alt={im.alt} fill sizes="50vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
              <Reveal className="absolute inset-x-0 bottom-0 p-6 md:p-10" delay={i * 0.1}>
                <h2 className="display text-[clamp(2.4rem,4.4vw,4.6rem)]">{c.name}</h2>
                <p className="mt-3 max-w-md text-lg text-cream/80">{c.line}</p>
              </Reveal>
            </div>
          );
        })}
      </section>

      <PackageExplorer images={pkgImages} />

      <section className="bg-cream" aria-label="Included in every retreat">
        <div className="mx-auto grid max-w-[1800px] gap-10 px-4 py-16 md:grid-cols-12 md:px-10 md:py-24">
          <div className="md:col-span-5">
            <ScrubText text="Everything you need, nothing you don't." className="display text-[clamp(2.4rem,4.6vw,4.8rem)] leading-[1.02]" />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.forms.detox} variant="dark">
                Enquiry form
              </Button>
              <Button href={`mailto:${site.email}?subject=Detox%20%26%20Yoga%20Retreat`} variant="ghost-dark">
                Email us
              </Button>
            </div>
          </div>
          <RevealGroup className="grid gap-px self-start bg-ink/10 sm:grid-cols-2 md:col-span-7">
            {detoxIncluded.map((t) => (
              <RevealItem key={t} className="flex gap-5 bg-cream p-5 md:p-7">
                <span className="mt-2.5 size-2 shrink-0 rotate-45 bg-gold" />
                <span className="text-lg">{t}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="grid bg-paper lg:grid-cols-2" aria-label="Preparing for your detox">
        <div className="px-4 py-16 md:px-10 md:py-20">
          <h2 className="display mb-8 text-[clamp(2.2rem,4vw,4rem)]">Before &amp; during</h2>
          <Accordion
            items={detoxGuidance.map((g) => ({
              title: g.title,
              content: (
                <ul className="space-y-2">
                  {g.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-gold" />
                      {p}
                    </li>
                  ))}
                </ul>
              ),
            }))}
          />
        </div>
        <ImageGrid cols={2} images={detoxTestimonials.map((t) => img(t, "Guest review")).concat(img("screenshot-2026-01-21-at-3-19-27-p-m", "Detox breakfast at Villa Gaia"))} />
      </section>

      <section className="bg-ink text-cream" aria-label="Detox videos">
        <div className="mx-auto flex max-w-[1800px] flex-wrap items-end justify-between gap-4 px-4 pb-8 pt-16 md:px-10">
          <h2 className="display text-[clamp(2.2rem,4vw,4rem)]">
            Watch the <span className="text-gold">cleanse</span>
          </h2>
          <p className="max-w-sm text-cream/65">Juicing, colonics, sauna and guest stories from Villa Gaia.</p>
        </div>
        <VideoStrip ids={detoxVideos} title="Detox video" />
      </section>

      <CtaBand title="Master your microbiome" line="Master your body, master your mind — begin with a few days at Gaia." image="screenshot-2026-01-09-at-7-55-19-a-m" />
    </>
  );
}
