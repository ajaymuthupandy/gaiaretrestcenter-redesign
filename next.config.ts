import type { NextConfig } from "next";

const legacy: Record<string, string> = {
  "/index.php": "/",
  "/Team-Gaia.php": "/team",
  "/bali-detox-yoga-transcendental-meditation-retreat.php": "/retreats",
  "/bali-detox-yoga-retreat.php": "/retreats/detox",
  "/bali-transcendental-meditation-retreat.php": "/retreats/transcendental-meditation",
  "/wellness-yoga-retreats-and-workshops-in-bali.php": "/upcoming-retreats",
  "/private-rental-and-accommodation-villa-gaia-bali.php": "/venue-rental",
  "/bali-excursions-and-activities.php": "/activities",
  "/colonics-massages-at-gaia-holistic-ubud-bali.php": "/holistic-therapies",
  "/colonics-in-bali.php": "/holistic-therapies",
  "/Photos-of-Rooms.php": "/rooms",
  "/gallery.php": "/past-retreats",
  "/Terms-and-Conditions.php": "/terms",
  "/contact-villa-gaia-bali.php": "/contact",
};

const nextConfig: NextConfig = {
  images: {
    // WebP only: AVIF doubles the optimised variants Vercel generates and caches per image.
    formats: ["image/webp"],
    // Sources are capped at 1920px (scripts/slim-images.mjs), so no larger variant is useful.
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920],
    minimumCacheTTL: 2678400,
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  async redirects() {
    return Object.entries(legacy).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
