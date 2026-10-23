import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import { Mark } from "@/components/ui/Brand";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[max(600px,calc(100svh-var(--frame)*2))] items-end overflow-hidden bg-ink text-cream">
      <Mark className="absolute -right-16 top-1/2 -z-10 h-[70%] -translate-y-1/2 text-gold/[0.06] md:right-10" />
      <div className="mx-auto w-full max-w-[1800px] px-4 pb-10 pt-32 md:px-10 md:pb-14">
        <p className="caps text-gold">Error 404</p>
        <h1 className="display mt-4 max-w-[16ch] text-[clamp(2.75rem,12vw,4.5rem)] leading-[0.9] md:text-[clamp(2rem,9.2vw,9rem)]">
          Page not
          <span className="block text-gold">found</span>
        </h1>
        <div className="mt-8 grid gap-6 border-t border-cream/20 pt-6 md:grid-cols-12 md:items-end">
          <p className="max-w-lg text-lg text-cream/85 md:col-span-5 md:text-xl">
            This path has wandered off among the rice terraces. Let us guide you back.
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-7 md:justify-end">
            <Button href="/">Home</Button>
            <Button href="/retreats" variant="ghost-light">
              Retreats
            </Button>
            <Button href="/contact" variant="ghost-light">
              Contact
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
