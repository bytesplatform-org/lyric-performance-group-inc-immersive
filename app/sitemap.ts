import type { MetadataRoute } from "next";
import { postBodies, postHref } from "./post-content";
import { siteUrl } from "./site";

type Entry = MetadataRoute.Sitemap[number];

const pages: { path: string; changeFrequency: Entry["changeFrequency"]; priority: number }[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/frontline-360", changeFrequency: "monthly", priority: 0.9 },
  { path: "/frontline-leader", changeFrequency: "monthly", priority: 0.8 },
  { path: "/frontline-manager", changeFrequency: "monthly", priority: 0.8 },
  { path: "/frontline-safety", changeFrequency: "monthly", priority: 0.8 },
  { path: "/frontline-performance", changeFrequency: "monthly", priority: 0.8 },
  { path: "/fractional-executive-services", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "yearly", priority: 0.7 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.7 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.2 },
  { path: "/accessibility-statement", changeFrequency: "yearly", priority: 0.2 },
  { path: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = postBodies[0]?.date;
  return [
    ...pages.map((p) => ({
      url: `${siteUrl}${p.path === "/" ? "" : p.path}`,
      ...(p.path === "/" || p.path === "/blog" ? { lastModified: latest } : {}),
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...postBodies.map((post) => ({
      url: `${siteUrl}${postHref(post.slug)}`,
      lastModified: post.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
