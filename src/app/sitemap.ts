import type { MetadataRoute } from "next";
import { MARBLE_STONES, SITE_CONFIG } from "@/data/marble-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/collections",
    "/projects",
    "/craftsmanship",
    "/about",
    "/contact",
  ].map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: new Date("2026-11-27"),
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : 0.85,
  }));

  const stoneRoutes = MARBLE_STONES.map((stone) => ({
    url: `${SITE_CONFIG.url}/collections/${stone.slug}`,
    lastModified: new Date("2026-11-27"),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...stoneRoutes];
}
