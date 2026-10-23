import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import EnquiryForm from "@/components/page/EnquiryForm";
import MapEmbed from "@/components/page/MapEmbed";
import Reveal from "@/components/motion/Reveal";
import { Mark } from "@/components/ui/Brand";
import { img } from "@/content/img";
import { site } from "@/content/site";

const hero = img("pool-view-aerial-shot", "Aerial view of the pool at Villa Gaia");

export const metadata: Metadata = {
  title: "Contact & Location",
  description: "Villa Gaia, Jl. Sriwedari No. 5, Tegallantang, Ubud, Bali — email gaiaretreatbali@gmail.com or message us on WhatsApp.",
  alternates: { canonical: "/contact" },
  openGraph: { images: [hero.src] },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title={"Contact\n& Location"}
        line="Fifteen minutes' walk from central Ubud, ninety minutes from Ngurah Rai Airport."
        image={hero}
        position="50% 55%"
      />
      {/* Cream base so the rounded panel edge never shows a dark hairline around the form column */}
      <section className="grid bg-cream text-cream lg:grid-cols-12" aria-label="Get in touch">
        <div className="relative overflow-hidden bg-ink px-4 py-16 md:px-10 lg:col-span-5 lg:py-20">
          <Mark className="pointer-events-none absolute -bottom-12 -right-12 h-48 text-cream/[0.04] md:h-64 lg:-bottom-16 lg:-right-16 lg:h-80" />
          <Reveal className="relative space-y-10">
            <div>
              <address className="text-xl not-italic leading-relaxed tracking-wide md:text-2xl">
                {site.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <p className="mt-3 text-cream/65">{site.directions}</p>
            </div>
            <div>
              <a href={`mailto:${site.email}`} className="block text-2xl tracking-wide text-cream transition-colors hover:text-gold xl:text-3xl">
                {site.email}
              </a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-cream/75 hover:text-gold">
                Message us on WhatsApp →
              </a>
            </div>
            <div className="caps -my-3 flex flex-wrap gap-x-6 !text-[0.7rem] text-cream/70">
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="min-h-11 whitespace-nowrap py-3 hover:text-gold">
                Instagram
              </a>
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="min-h-11 whitespace-nowrap py-3 hover:text-gold">
                Facebook
              </a>
              <a href={site.social.tripadvisor} target="_blank" rel="noopener noreferrer" className="min-h-11 whitespace-nowrap py-3 hover:text-gold">
                TripAdvisor
              </a>
              <a href={site.villaMapLink} target="_blank" rel="noopener noreferrer" className="min-h-11 whitespace-nowrap py-3 hover:text-gold">
                Google Maps
              </a>
            </div>
          </Reveal>
        </div>
        <div className="bg-cream px-4 py-16 text-ink md:px-10 lg:col-span-7 lg:py-20 xl:px-16">
          <h2 className="display text-[clamp(2.4rem,4.6vw,4.8rem)]">
            Send an <span className="text-bronze">enquiry</span>
          </h2>
          <div className="mt-8">
            <EnquiryForm
              options={["Detox & Yoga Retreat", "Transcendental Meditation Retreat", "Private villa rental", "Colonics & massage", "Activities & trips", "Something else"]}
            />
          </div>
        </div>
      </section>
      <section className="relative h-[55svh] bg-ink" aria-label="Map">
        <MapEmbed src={site.villaMap} title="Villa Gaia on Google Maps" className="h-full" />
      </section>
    </>
  );
}
