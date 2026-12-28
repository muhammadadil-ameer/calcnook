import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { absoluteUrl, site } from "@/lib/site";

const staticUpdated: Record<string, string> = {
  "/": site.launchDate,
  "/percentage-calculator/": site.launchDate,
  "/blog/": site.launchDate,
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
    { path: "/blog/", priority: 0.6 },
    { path: "/about/", priority: 0.3 },
    { path: "/contact/", priority: 0.3 },
    { path: "/privacy/", priority: 0.3 },
    { path: "/terms/", priority: 0.3 },
    { path: "/disclaimer/", priority: 0.3 },
  ];

  const staticEntries = pages.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: staticUpdated[p.path] ?? site.launchDate,
    changeFrequency: "monthly" as const,
    priority: p.priority,
  }));

  const blogEntries = blogPosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}/`),
    lastModified: post.date,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticEntries, ...blogEntries];
}
