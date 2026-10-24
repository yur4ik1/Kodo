"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "./LocaleProvider";
import { switchPath, type Locale } from "@/i18n/config";
import { switchLanguage } from "@/lib/langSwitch";

const OPTIONS: { locale: Locale; code: string }[] = [
  { locale: "en", code: "EN" },
  { locale: "uk", code: "UA" },
];

/* EN / UA pill (compact: one round button with the other language). Real
   links: crawlable, open in a new tab with a modifier; a plain click runs
   the blur-wave switch and keeps the scroll position. */
export default function LangSwitch({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const { locale, t } = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const other = switchPath(pathname, locale === "en" ? "uk" : "en");

  useEffect(() => {
    router.prefetch(other);
  }, [router, other]);

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>, to: Locale) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (to === locale) return;
    switchLanguage(() => router.push(other, { scroll: false }));
  };

  if (compact) {
    const to = OPTIONS.find((o) => o.locale !== locale)!;
    return (
      <a
        href={other}
        hrefLang={to.locale}
        lang={to.locale}
        aria-label={t.lang[to.locale]}
        onClick={(e) => onClick(e, to.locale)}
        className={`grid size-11 place-items-center rounded-full border border-line/12 bg-line/5 text-[12px] font-semibold tracking-[.04em] text-fg transition-colors duration-[180ms] ease-[ease] hover:bg-line/10 ${className}`}
      >
        {to.code}
      </a>
    );
  }

  return (
    <div
      role="group"
      aria-label={t.lang.label}
      className={`inline-flex h-10 items-center rounded-full border border-line/12 bg-line/5 p-1 text-[12px] font-semibold tracking-[.04em] ${className}`}
    >
      {OPTIONS.map((o) => {
        const on = o.locale === locale;
        return (
          <a
            key={o.locale}
            href={on ? pathname : other}
            hrefLang={o.locale}
            lang={o.locale}
            aria-label={t.lang[o.locale]}
            aria-current={on ? "true" : undefined}
            onClick={(e) => onClick(e, o.locale)}
            className={`grid h-8 min-w-9 place-items-center rounded-full px-2.5 transition-colors duration-[180ms] ease-[ease] ${
              on ? "bg-card text-fg shadow-[0_1px_3px_rgba(16,20,40,.14)]" : "text-quiet hover:text-fg"
            }`}
          >
            {o.code}
          </a>
        );
      })}
    </div>
  );
}
