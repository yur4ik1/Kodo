import type { Metadata } from "next";
import { en, type Dict } from "./en";
import { uk } from "./uk";
import { localePath, OG_LOCALE, type Locale } from "./config";

/* Server-side only: client components get their strings from LocaleProvider,
   so the other language never ships to the browser. */
const DICTS: Record<Locale, Dict> = { en, uk };

export const getDict = (locale: Locale) => DICTS[locale];

const OG_IMAGE: Record<Locale, { url: string; width: number; height: number; alt: string }> = {
  en: { url: "/og/kodo-en.png", width: 1200, height: 630, alt: "Kodo - Webflow, HubSpot and Next.js studio" },
  uk: { url: "/og/kodo-uk.png", width: 1200, height: 630, alt: "Kodo - студія розробки на Webflow, HubSpot і Next.js" },
};

/** Page metadata with canonical + hreflang alternates for a page that exists in both languages */
export function pageMetadata(
  locale: Locale,
  path: string,
  m: { title: string; description: string; ogTitle?: string; ogDescription?: string; absoluteTitle?: boolean }
): Metadata {
  const url = localePath(locale, path);
  const ogTitle = m.ogTitle ?? (m.absoluteTitle ? m.title : `${m.title} | Kodo`);
  const ogDescription = m.ogDescription ?? m.description;
  return {
    title: m.absoluteTitle ? { absolute: m.title } : m.title,
    description: m.description,
    alternates: {
      canonical: url,
      languages: { en: localePath("en", path), uk: localePath("uk", path), "x-default": localePath("en", path) },
    },
    openGraph: {
      type: "website",
      url,
      siteName: "Kodo",
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE[locale === "en" ? "uk" : "en"],
      title: ogTitle,
      description: ogDescription,
      images: [OG_IMAGE[locale]],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description: ogDescription, images: [OG_IMAGE[locale].url] },
  };
}

export type { Dict, Locale };
