import type { MetadataRoute } from "next";
import {
  getAllPosts,
  getAllCategories,
  isIndexedCategory,
  isIndexedPost,
  SITE_URL,
} from "@/lib/content";
import { LANDING_PAGES, POLICY_PAGES } from "@/lib/routes";
import { CALCULATOR_PATHS } from "@/lib/calculators";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/blog/`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/about/`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/contact/`, changeFrequency: "yearly", priority: 0.5 },
    ...POLICY_PAGES.map((p) => ({
      url: `${SITE_URL}${p.href}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    // /connect/ is the QR-code destination printed into Russell's decks and
    // handouts — the path is permanent, so keep it discoverable.
    { url: `${SITE_URL}/connect/`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/ask-russell/`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE_URL}/events/`, changeFrequency: "weekly", priority: 0.6 },
  ];

  for (const p of LANDING_PAGES) {
    entries.push({ url: `${SITE_URL}/${p.slug}/`, changeFrequency: "monthly", priority: 0.8 });
  }
  for (const path of CALCULATOR_PATHS) {
    entries.push({ url: `${SITE_URL}${path}`, changeFrequency: "monthly", priority: 0.7 });
  }
  for (const post of getAllPosts().filter((p) => isIndexedPost(p.slug))) {
    entries.push({
      url: `${SITE_URL}${post.url}`,
      lastModified: post.updated || post.date,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }
  for (const c of getAllCategories().filter((c) => isIndexedCategory(c.slug))) {
    entries.push({ url: `${SITE_URL}/blog/category/${c.slug}/`, changeFrequency: "weekly", priority: 0.4 });
  }
  // Every noindex page is left out: tag archives, thin categories and off-topic posts
  // (lib/content.ts). Listing one would only create "noindex URL in sitemap" warnings.
  return entries;
}
