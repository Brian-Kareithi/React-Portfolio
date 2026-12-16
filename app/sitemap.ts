import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

/** Last real change per route, so the sitemap's freshness signal is honest instead of one
 * shared date on every URL. Routes not listed fall back to `siteConfig.lastUpdated`. */
const routeLastModified: Record<string, string> = {
  "/": "2026-12-16",
  "/about": "2026-12-16",
  "/troubleshooting": "2026-12-16",
  "/how-i-work": "2026-12-16",
  "/projects": "2026-12-16",
  "/contact": "2026-12-16",
  "/homelab": "2026-12-16",
  "/resume": "2026-12-02",
  "/games": "2026-12-02",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const dateFor = (path: string) => new Date(routeLastModified[path] ?? siteConfig.lastUpdated);

  return [
    { url: base, lastModified: dateFor("/"), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about`, lastModified: dateFor("/about"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/troubleshooting`, lastModified: dateFor("/troubleshooting"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/how-i-work`, lastModified: dateFor("/how-i-work"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/projects`, lastModified: dateFor("/projects"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: dateFor("/contact"), changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/homelab`, lastModified: dateFor("/homelab"), changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/resume`, lastModified: dateFor("/resume"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/games`, lastModified: dateFor("/games"), changeFrequency: "monthly", priority: 0.4 },
  ];
}