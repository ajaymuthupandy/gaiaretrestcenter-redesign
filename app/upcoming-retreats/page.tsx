import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/page/PageHero";
import EnquiryForm from "@/components/page/EnquiryForm";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { img } from "@/content/img";
import { site } from "@/content/site";
import { upcoming } from "@/content/places";

const hero = img("savasana-by-the-pool-bali", "Guests resting in savasana in the open-air yoga shala at Villa Gaia");

export const metadata: Metadata = {
  title: "Upcoming Wellness & Yoga Retreats in Bali",
  description: "Hosted yoga, meditation and wellness retreats at Villa Gaia, Ubud — plus our signature Detox and TM retreats, open all year.",
  alternates: { canonical: "/upcoming-retreats" },
  openGraph: { type: "website", siteName: site.name, images: [hero.src] },
};

/** Static page: re-render daily so past hosted retreats drop off. */
export const revalidate = 86400;

const signature = [
  { title: "Detox & Yoga Retreat", dates: "Year-round · arrive any day", length: "3, 5, 7 or 10 days", href: "/retreats/detox", image: "coconut-water-in-bali-villa-gaia-retreat", alt: "Fresh coconut with a frangipani flower" },
  { title: "Transcendental Meditation", dates: "Year-round · arrive any day", length: "6 days / 5 nights", href: "/retreats/transcendental-meditation", image: "more-mindful-woman-window-1080x675", alt: "Woman meditating with eyes closed by a window" },
];

export default function UpcomingPage() {
  const today = new Date().toISOString().slice(0, 10);
  const hosted = upcoming.filter((u) => u.end >= today);
  return (
    <>
      <PageHero
        title={"Upcoming\nRetreats"}
        line="Hosted programmes by facilitators from around the world, alongside our signature retreats."
        image={hero}
        position="50% 60%"
      />

      <section className="grid gap-px bg-ink md:grid-cols-2" aria-label="Open all year">
        {signature.map((s) => {
          const im = img(s.image, s.alt);
          return (
            <div key={s.title} className="relative flex min-h-[48svh] items-end overflow-hidden text-cream">
              <Image src={im.src} alt={im.alt} fill sizes="50vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/10" />
              <div className="relative flex w-full flex-wrap items-end justify-between gap-4 p-6 md:p-10">
                <div>
                  <h2 className="display text-3xl md:text-5xl">{s.title}</h2>
                  <p className="mt-2 text-cream/75">
                    <span className="text-gold">{s.dates}</span> · <span className="whitespace-nowrap">{s.length}</span>
                  </p>
                </div>
                <Button href={s.href} variant="ghost-light">
                  Details
                </Button>
              </div>
            </div>
          );
        })}
      </section>

      {hosted.length === 0 && (
        <section className="bg-paper" aria-label="Hosted retreats">
          <Reveal className="mx-auto max-w-[1800px] px-4 py-16 md:px-10 md:py-24">
            <h2 className="display max-w-[22ch] text-[clamp(2.2rem,4vw,4rem)]">
              New hosted retreats are <span className="text-bronze">announced soon</span>
            </h2>
            <p className="mt-4 max-w-md text-lg text-ink/70">Our signature retreats run year-round — arrive any day, subject to room availability.</p>
            <div className="mt-8">
              <Button href="/retreats" variant="dark">
                Signature retreats
              </Button>
            </div>
          </Reveal>
        </section>
      )}

      {hosted.map((u, i) => {
        const im = img(u.image, u.alt);
        return (
          <section key={u.title} className={`grid bg-cream lg:grid-cols-2 ${i % 2 ? "" : "bg-paper"}`} aria-label={u.title}>
            <div className={`relative min-h-[60svh] ${i % 2 ? "lg:order-2" : ""}`}>
              <Image src={im.src} alt={im.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <Reveal className="flex flex-col justify-center px-4 py-14 md:px-10">
              <h2 className="display text-[clamp(2.4rem,4.4vw,4.6rem)]">{u.title}</h2>
              <p className="mt-3 text-lg text-ink/70">
                <span className="text-bronze">{u.dates}</span> · {u.length}
              </p>
              <ul className="mt-8 grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2">
                {u.includes.map((x) => (
                  <li key={x} className={`flex items-center gap-3 p-4 ${i % 2 ? "bg-cream" : "bg-paper"}`}>
                    <span className="size-1.5 shrink-0 rotate-45 bg-gold" />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href={u.link} variant="dark">
                  Visit facilitator
                </Button>
              </div>
            </Reveal>
          </section>
        );
      })}

      <section className="grid bg-ink text-cream lg:grid-cols-12" aria-label="Enquire">
        <div className="relative min-h-[50svh] lg:col-span-5">
          <Image src={img("flower-mandala-at-gaia-retreat-center-in-bali").src} alt="Flower mandala at Gaia Retreat Center" fill sizes="40vw" className="object-cover" />
        </div>
        <div className="px-4 py-16 md:px-10 lg:col-span-7 lg:py-20">
          <h2 className="display text-[clamp(2.4rem,4.6vw,4.8rem)]">
            Save your <span className="text-gold">place</span>
          </h2>
          <p className="mt-3 max-w-md text-cream/70">Tell us which retreat calls you — we&apos;ll reply with availability.</p>
          <div className="mt-8">
            <EnquiryForm dark options={[...hosted.map((u) => u.title), ...signature.map((s) => s.title), "Something else"]} />
          </div>
        </div>
      </section>
    </>
  );
}
