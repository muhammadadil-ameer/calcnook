import type { MetadataRoute } from "next";
import { absoluteUrl, site } from "@/lib/site";

const staticUpdated: Record<string, string> = {
  "/": site.launchDate,
  "/percentage-calculator/": site.launchDate,
  "/about/": site.launchDate,
  "/contact/": site.launchDate,
  "/privacy/": site.launchDate,
  "/terms/": site.launchDate,
  "/disclaimer/": site.launchDate,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/percentage-calculator/", priority: 0.9 },
    { path: "/about/", priority: 0.3 },
    { path: "/contact/", priority: 0.3 },
    { path: "/privacy/", priority: 0.3 },
    { path: "/terms/", priority: 0.3 },
    { path: "/disclaimer/", priority: 0.3 },
  ];
  return pages.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: staticUpdated[p.path] ?? site.launchDate,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
