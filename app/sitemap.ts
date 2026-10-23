import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes = [
  "",
  "/retreats",
  "/retreats/detox",
  "/retreats/transcendental-meditation",
  "/upcoming-retreats",
  "/venue-rental",
  "/activities",
  "/holistic-therapies",
  "/rooms",
  "/team",
  "/past-retreats",
  "/terms",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: "monthly", priority: r === "" ? 1 : 0.7 }));
}
