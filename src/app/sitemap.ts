import type { MetadataRoute } from "next";
import { LOCALES, LOCALIZED_PATHS, localePath } from "@/i18n/config";
import { getAllPosts } from "@/lib/blog";

const BASE = "https://kodo.build";

const PRIORITY: Record<string, number> = {
  "/": 1,
  "/ai-development": 0.95,
  "/mobile-app-development": 0.9,
  "/webflow-development": 0.9,
  "/react-development": 0.9,
  "/hubspot-development": 0.9,
  "/about": 0.8,
  "/privacy": 0.3,
};

export default function sitemap(): MetadataRoute.Sitemap {
  /* Every localized page once per language, each listing both versions */
  const localized = LOCALIZED_PATHS.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${BASE}${localePath(locale, path)}`,
      lastModified: new Date(),
      changeFrequency: path === "/privacy" ? ("yearly" as const) : ("monthly" as const),
      priority: PRIORITY[path] ?? 0.5,
      alternates: {
        languages: {
          en: `${BASE}${localePath("en", path)}`,
          uk: `${BASE}${localePath("uk", path)}`,
          "x-default": `${BASE}${localePath("en", path)}`,
        },
      },
    }))
  );

  const blog = [
    { url: `${BASE}/blog`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 },
    ...getAllPosts().map((post) => ({
      url: `${BASE}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  return [...localized, ...blog];
}
