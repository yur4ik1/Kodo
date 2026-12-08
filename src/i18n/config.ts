/* Locales and URL helpers. English lives at the root, Ukrainian under /uk.
   The blog is English-only. */

export const LOCALES = ["en", "uk"] as const;
export type Locale = (typeof LOCALES)[number];

export const OG_LOCALE: Record<Locale, string> = { en: "en_US", uk: "uk_UA" };

/* Pages that exist in both languages, by their English path */
export const LOCALIZED_PATHS = [
  "/",
  "/ai-development",
  "/mobile-app-development",
  "/webflow-development",
  "/react-development",
  "/hubspot-development",
  "/about",
  "/privacy",
];

export function localePath(locale: Locale, path: string) {
  if (locale === "en") return path;
  return path === "/" ? "/uk" : `/uk${path}`;
}

export function parsePath(pathname: string): { locale: Locale; path: string } {
  if (pathname === "/uk" || pathname.startsWith("/uk/")) {
    return { locale: "uk", path: pathname.slice(3) || "/" };
  }
  return { locale: "en", path: pathname };
}

/** Where the language switch leads from the current page */
export function switchPath(pathname: string, to: Locale) {
  const { path } = parsePath(pathname);
  return localePath(to, LOCALIZED_PATHS.includes(path) ? path : "/");
}
