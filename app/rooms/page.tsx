import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/page/PageHero";
import { LightboxImage } from "@/components/ui/Lightbox";
import { TextLink } from "@/components/ui/Button";
import CtaBand from "@/components/layout/CtaBand";
import { img } from "@/content/img";
import { rooms } from "@/content/places";

const hero = img("entrance-to-villa-gaia-ubud-bali-front-door", "Entrance to Villa Gaia");

export const metadata: Metadata = {
  title: "Rooms at Villa Gaia",
  description: "Eight bedrooms at Villa Gaia, Ubud — a Superior Master with rice-field balcony, Deluxe suites with outdoor baths, and garden-facing Standard rooms.",
  alternates: { canonical: "/rooms" },
  openGraph: { images: [hero.src] },
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function RoomsPage() {
  return (
    <>
      <PageHero
        title={"Rooms\n& Suites"}
        line="Canopy beds, carved teak and open-air bathrooms — every room opens to the garden or jungle."
        image={hero}
        position="50% 62%"
        facts={[
          { value: "8", label: "Bedrooms" },
          { value: "18", label: "Guests max" },
          { value: "4", label: "Categories" },
        ]}
      />

      <div className="relative flex flex-col gap-[var(--frame)] !overflow-visible !rounded-none">
        {rooms.map((r, i) => {
          const images = r.images.map((n) => img(n, `${r.name} at Villa Gaia`));
          return (
            <section
              key={r.name}
              id={slug(r.name)}
              className="grid min-h-[calc(100svh-var(--frame)*2)] overflow-hidden rounded-[var(--radius-panel)] bg-ink text-cream lg:grid-cols-12"
              aria-label={r.name}
            >
              <div className={`relative min-h-[55svh] lg:col-span-8 ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={images[0].src} alt={images[0].alt} fill sizes="(min-width:1024px) 66vw, 100vw" className="object-cover" priority={i === 0} />
              </div>
              <div className="flex flex-col justify-center gap-8 px-4 py-8 md:px-10 lg:col-span-4 lg:py-12">
                <div>
                  <h2 className="display text-[clamp(2.4rem,3.6vw,3.8rem)]">{r.name}</h2>
                  <p className="caps mt-2 text-gold">
                    {r.category} · {r.floor}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-cream/80">
                    {r.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-gold" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 grid gap-1" style={{ gridTemplateColumns: `repeat(${images.length}, minmax(0, 1fr))` }}>
                    {images.map((_, k) => (
                      <LightboxImage key={k} images={images} index={k} className="aspect-[4/3] first:rounded-l-xl last:rounded-r-xl" sizes="10vw" />
                    ))}
                  </div>
                  <div className="-mb-3.5 mt-3.5">
                    <TextLink href={`/contact?room=${slug(r.name)}`} light className="py-3.5">
                      Enquire about this room<span className="sr-only">: {r.name}</span>
                    </TextLink>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBand title="Stay with us" line="Rooms are booked with our signature retreats or with the whole villa." image="villa-gaia-interior-1" />
    </>
  );
}
