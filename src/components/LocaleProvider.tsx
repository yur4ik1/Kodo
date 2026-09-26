"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { ChromeDict } from "@/i18n/en";
import type { Locale } from "@/i18n/config";

/* Current locale + chrome strings (header, footer, modal…) for client
   components. Pages pass only their own language's strings. */
const LocaleContext = createContext<{ locale: Locale; t: ChromeDict } | null>(null);

export function LocaleProvider({ locale, t, children }: { locale: Locale; t: ChromeDict; children: ReactNode }) {
  const value = useMemo(() => ({ locale, t }), [locale, t]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
