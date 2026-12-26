import type { MetadataRoute } from "next";
import { services } from "@/config/business";
import { guides } from "@/content/guides";
import { absoluteUrl } from "@/lib/utils";

type Entry = { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly"; lastModified?: string };

/** New services and guides are added automatically. lastmod is only given where we track a real date. */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Entry[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" },
    ...services.map((s): Entry => ({ path: `/services/${s.slug}`, priority: 0.8, changeFrequency: "monthly" })),
    { path: "/guides", priority: 0.8, changeFrequency: "weekly" },
    ...guides.map((g): Entry => ({ path: `/guides/${g.slug}`, priority: 0.8, changeFrequency: "monthly", lastModified: g.updated })),
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/how-it-works", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  ];
  return routes.map(({ path, ...rest }) => ({ url: absoluteUrl(path), ...rest }));
}
