import Image from "next/image";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import { TextLink } from "@/components/ui/Button";
import { img } from "@/content/img";
import { rooms } from "@/content/places";

const spans = [
  "md:col-span-2 md:row-span-2",
  "",
  "",
  "",
  "",
  "md:col-span-2",
  "md:col-span-2",
];

export default function RoomsGrid() {
  return (
    <section className="bg-ink text-cream" aria-label="Rooms">
      <div className="mx-auto flex max-w-[1800px] flex-wrap items-end justify-between gap-6 px-4 pb-10 pt-16 md:px-10 md:pt-24">
        <SplitReveal text="Eight bedrooms, each a sanctuary" className="display max-w-4xl text-[clamp(2.4rem,5vw,5.4rem)]" />
        <div className="max-w-xs space-y-4 pb-2">
          <p className="text-cream/70">Canopy beds, open-sky showers and balconies over the jungle.</p>
          <TextLink href="/rooms" light>
            Tour the rooms
          </TextLink>
        </div>
      </div>
      <RevealGroup className="grid auto-rows-[46vw] grid-cols-2 gap-px bg-cream/10 md:auto-rows-[22vw] md:grid-cols-4" stagger={0.07}>
        {rooms.map((r, i) => {
          const image = img(r.images[0], `${r.name} at Villa Gaia`);
          return (
            <RevealItem key={r.name} className={`group relative overflow-hidden bg-ink ${spans[i] ?? ""} ${i === rooms.length - 1 ? "col-span-2" : ""}`}>
              <Link href={`/rooms#${r.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="absolute inset-0">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width:768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-x-4 gap-y-1 p-4 md:p-6">
                  <h3 className="display min-w-0 text-xl md:text-3xl">{r.name}</h3>
                  <span className="caps hidden shrink-0 pb-1 text-right text-gold sm:block">{r.category}</span>
                </div>
              </Link>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
