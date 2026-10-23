import ParallaxImage from "@/components/motion/ParallaxImage";
import SplitReveal from "@/components/motion/SplitReveal";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { img } from "@/content/img";
import { site } from "@/content/site";

export default function CtaBand({
  title = "Begin your retreat",
  line = "Tell us your dates — we will shape the stay around you.",
  image = "unsplash-image-2wltwzlnrc",
}: {
  title?: string;
  line?: string;
  image?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[62svh] items-end overflow-hidden bg-ink text-cream">
      <ParallaxImage image={img(image, image === "unsplash-image-2wltwzlnrc" ? "Rice terraces near Ubud, Bali" : undefined)} className="!absolute inset-0 -z-10" amount={18} zoom />
      <div className="absolute inset-0 -z-10 scrim-full" />
      <div className="mx-auto grid w-full max-w-[1800px] gap-8 px-4 pb-10 md:grid-cols-12 md:items-end md:px-10 md:pb-14">
        <SplitReveal text={title} className="display text-[clamp(2.6rem,7vw,7rem)] md:col-span-8" />
        <Reveal className="md:col-span-4 md:pb-3" delay={0.2}>
          <p className="max-w-sm text-lg text-cream/85">{line}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/contact">Enquire now</Button>
            <Button href={site.whatsapp} variant="ghost-light">
              WhatsApp
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
