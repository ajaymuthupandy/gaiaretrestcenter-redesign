import type { Metadata, Viewport } from "next";
import { Philosopher } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Intro from "@/components/layout/Intro";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import { LightboxProvider } from "@/components/ui/Lightbox";
import { nav, site } from "@/content/site";
import { img } from "@/content/img";

const brand = Philosopher({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-brand", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Gaia Retreat Center | Detox, Yoga & Meditation Retreats in Ubud, Bali",
    template: "%s | Gaia Retreat Ubud",
  },
  description:
    "A retreat villa among the rice terraces of Ubud, Bali — detox & yoga retreats, Transcendental Meditation, holistic therapies and private venue rental.",  openGraph: {
    type: "website",
    siteName: site.name,
    images: [{ url: "/images/yogagaiarc.webp", width: 2400, height: 1800 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#12100c" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: site.name,
  url: site.url,
  email: site.email,
  image: `${site.url}/images/yogagaiarc.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Sriwedari No. 5, Br. Tegallantang",
    addressLocality: "Ubud",
    addressRegion: "Bali",
    postalCode: "80571",
    addressCountry: "ID",
  },
  geo: { "@type": "GeoCoordinates", latitude: -8.494494588858762, longitude: 115.26660882883607 },
  sameAs: [site.social.instagram, site.social.facebook, site.social.tripadvisor],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const items = nav.map(({ image, ...n }) => ({ ...n, img: img(image) }));
  return (
    <html lang="en" className={brand.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LightboxProvider>
          <Intro />
          <SmoothScroll />
          <Nav items={items} />
          <main className="frame">{children}</main>
          <Footer />
        </LightboxProvider>
      </body>
    </html>
  );
}
