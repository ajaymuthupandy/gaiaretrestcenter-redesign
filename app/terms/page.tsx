import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import { img } from "@/content/img";
import { terms } from "@/content/terms";
import { site } from "@/content/site";

const hero = img("pool-view-1", "Pool at Villa Gaia");

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Booking, payment, cancellation, postponement and privacy terms for retreats and venue rental at Gaia Retreat Center, Ubud.",
  alternates: { canonical: "/terms" },
  openGraph: { images: [hero.src] },
};

export default function TermsPage() {
  return (
    <>
      <PageHero title={"Terms &\nConditions"} line="Booking, payments, postponements and privacy." image={hero} />
      <section className="grid bg-cream lg:grid-cols-12" aria-label="Terms">
        <aside className="border-ink/10 px-4 pt-12 md:px-10 lg:col-span-4 lg:border-r lg:py-20">
          <div className="lg:sticky lg:top-28">
            <p className="display text-3xl leading-tight">Questions about a booking?</p>
            <p className="mt-3 text-ink/65">We&apos;re happy to explain any point before you pay a deposit.</p>
            <div className="mt-6">
              <Button href={`mailto:${site.email}`} variant="dark">
                Email us
              </Button>
            </div>
          </div>
        </aside>
        <div className="px-4 py-12 md:px-10 lg:col-span-8 lg:py-20 xl:px-16">
          <Accordion
            headingLevel={2}
            items={terms.map((t) => ({
              title: t.title,
              content: (
                <ul className="max-w-[68ch] space-y-3">
                  {t.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-gold" />
                      <span className="text-pretty">{p}</span>
                    </li>
                  ))}
                </ul>
              ),
            }))}
          />
        </div>
      </section>
    </>
  );
}
