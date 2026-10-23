import Link from "next/link";
import { Logo } from "@/components/ui/Brand";
import { site } from "@/content/site";

const links = [
  { label: "Retreats", href: "/retreats" },
  { label: "Upcoming", href: "/upcoming-retreats" },
  { label: "Venue", href: "/venue-rental" },
  { label: "Activities", href: "/activities" },
  { label: "Therapies", href: "/holistic-therapies" },
  { label: "Rooms", href: "/rooms" },
  { label: "Team", href: "/team" },
  { label: "Past Retreats", href: "/past-retreats" },
  { label: "Contact", href: "/contact" },
];

const social = [
  { label: "Instagram", href: site.social.instagram },
  { label: "Facebook", href: site.social.facebook },
  { label: "TripAdvisor", href: site.social.tripadvisor },
  { label: "YouTube", href: site.social.youtube },
];

export default function Footer() {
  return (
    <footer className="p-[var(--frame)]">
      <div className="panel bg-ink px-5 py-8 text-cream md:px-10 md:py-10">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
          <Link href="/" aria-label="Gaia Retreat Center — home" className="text-gold">
            <Logo />
          </Link>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center text-cream/75 transition-colors hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 grid gap-6 border-t border-cream/10 pt-6 md:grid-cols-12 md:items-center">
          <p className="text-sm leading-relaxed text-cream/60 md:col-span-6 xl:col-span-5">
            {site.address.join(", ")}
            <br />
            <a href={`mailto:${site.email}`} className="text-gold hover:text-gold-warm">
              {site.email}
            </a>
          </p>
          <form
            action={site.mailchimp}
            method="post"
            target="_blank"
            className="flex rounded-full border border-cream/20 py-1 pl-5 pr-1 focus-within:border-gold md:col-span-6 xl:col-span-3"
          >
            <label htmlFor="mce-EMAIL" className="sr-only">
              Email address
            </label>
            <input
              id="mce-EMAIL"
              type="email"
              name="EMAIL"
              required
              placeholder="Newsletter — your email"
              className="h-11 min-w-0 flex-1 bg-transparent text-sm text-cream placeholder:text-cream/40 focus:outline-none"
            />
            <button type="submit" className="caps h-11 rounded-full bg-gold px-5 !text-[0.62rem] text-ink transition-colors hover:bg-gold-warm">
              Join
            </button>
          </form>
          <div className="caps flex flex-wrap justify-between gap-x-3 !text-[0.62rem] text-cream/60 md:col-span-12 md:justify-start md:gap-x-5 xl:col-span-4 xl:flex-nowrap xl:justify-end">
            {social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-gold">
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-between gap-3 text-xs text-cream/40">
          <span>© {new Date().getFullYear()} Gaia Retreat Center · Ubud, Bali</span>
          <Link href="/terms" className="-my-3 py-3 hover:text-gold">
            Terms &amp; Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
