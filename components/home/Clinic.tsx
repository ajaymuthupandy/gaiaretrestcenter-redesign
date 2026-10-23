import ParallaxImage from "@/components/motion/ParallaxImage";
import Reveal, { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { img } from "@/content/img";
import { spaPackage, therapies } from "@/content/places";
import { site } from "@/content/site";

export default function Clinic() {
  const list = therapies.filter((t) =>
    ["Colonic Hydrotherapy", "Balinese Massage", "Hot Stone Massage", "Lomi Lomi", "Lymphatic Drainage", "Far Infrared Sauna"].includes(t.name),
  );
  return (
    <section className="grid bg-cream lg:grid-cols-2" aria-label="Holistic clinic">
      <div className="relative grid min-h-[70svh] grid-rows-[1fr_auto]">
        <ParallaxImage
          image={img("bali-gh-fb-banner", "Massage at Gaia Holistic, Ubud")}
          className="h-full min-h-[60svh]"
          imgClassName="object-[40%_50%]"
          sizes="(min-width:1024px) 50vw, 100vw"
        />
        <div className="absolute bottom-0 left-0 bg-gold p-6 text-ink md:p-8">
          <p className="display text-5xl md:text-6xl">{spaPackage.price}</p>
          <p className="mt-1">
            5-day spa package <span className="text-ink/60 line-through">{spaPackage.was}</span>
          </p>
        </div>
      </div>
      <div className="flex flex-col justify-center px-4 py-16 md:px-10 md:py-20 xl:px-20">
        <Reveal>
          <h2 className="display text-[clamp(2.6rem,4.8vw,5rem)]">
            Gaia <span className="text-bronze">Holistic</span>
          </h2>
          <p className="mt-4 max-w-md text-lg text-ink/70">Colonics by registered nurses and Balinese massage, ten minutes away in Ubud town.</p>
        </Reveal>
        <RevealGroup className="mt-10 border-t border-ink/15" stagger={0.06}>
          {list.map((t) => {
            // Two durations → two prices. Show both next to the durations; where the durations are hidden, "from".
            const [lo, hi] = t.price.split(" / ").map((p) => p.replace(/,000$/, "k"));
            return (
              <RevealItem key={t.name} className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-4">
                <span className="display text-lg md:text-xl">{t.name}</span>
                <span className="hidden flex-1 border-b border-dotted border-ink/25 sm:block" />
                <span className="whitespace-nowrap text-right text-ink/70">
                  <span className="mr-3 hidden text-sm text-muted sm:inline lg:hidden xl:inline">{t.time}</span>
                  {hi ? (
                    <>
                      <span className="sm:hidden lg:inline xl:hidden">from IDR {lo}</span>
                      <span className="hidden sm:inline lg:hidden xl:inline">
                        IDR {lo} / {hi}
                      </span>
                    </>
                  ) : (
                    <>IDR {t.price}</>
                  )}
                </span>
              </RevealItem>
            );
          })}
        </RevealGroup>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href={site.whatsapp} variant="dark">
            Book on WhatsApp
          </Button>
          <Button href="/holistic-therapies" variant="ghost-dark">
            Full menu
          </Button>
        </div>
      </div>
    </section>
  );
}
