"use client";

import { useCallback, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Header from "./Header";
import Footer from "./Footer";
import ContactModal from "./ContactModal";
import { LocaleProvider } from "./LocaleProvider";
import Motion from "./Motion";
import Preloader from "./Preloader";
import SmoothScroll, { lockScroll } from "./SmoothScroll";
import type { ChromeDict } from "@/i18n/en";
import type { Locale } from "@/i18n/config";
import { isLangSwitching, pageReady } from "@/lib/langSwitch";

const CustomCursor = dynamic(() => import("./CustomCursor"), { ssr: false });
const ExitIntentPopup = dynamic(() => import("./ExitIntentPopup"), { ssr: false });

/* The preloader plays once per full page load, never on client navigation */
let hasLoadedOnce = false;

/* The custom cursor only loads for a real mouse (never on touch screens) */
const FINE_POINTER = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const subscribePointer = (onChange: () => void) => {
  const mq = window.matchMedia(FINE_POINTER);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

type Props = {
  children: ReactNode;
  locale: Locale;
  /** header / footer / modal strings in the page's language */
  chrome: ChromeDict;
  /** Wordmark preloader on desktop first load (homepage) */
  preloader?: boolean;
  /** "Before you go" audit popup */
  exitIntent?: boolean;
};

/* Page chrome shared by every route: header, footer, contact modal, smooth
   scroll, cursor, motion runtime. Page sections render as children. */
export default function SiteShell({ children, locale, chrome, preloader = false, exitIntent = false }: Props) {
  const [loading, setLoading] = useState(preloader && !hasLoadedOnce);
  /* Arriving through the language switch: no entrance replay, the wave covers it */
  const [calm] = useState(isLangSwitching);
  const finePointer = useSyncExternalStore(subscribePointer, () => window.matchMedia(FINE_POINTER).matches, () => false);

  /* Whichever page loads first, later client navigations skip the preloader */
  useEffect(() => {
    hasLoadedOnce = true;
    document.documentElement.lang = locale;
    pageReady();
  }, [locale]);

  useEffect(() => {
    if (loading) return lockScroll();
  }, [loading]);

  const onPreloaderDone = useCallback(() => setLoading(false), []);

  return (
    <LocaleProvider locale={locale} t={chrome}>
      <div lang={locale} className="contents">
        <a
          href="#main"
          className="fixed top-3 -left-[9999px] z-[200] rounded-full bg-ink px-[18px] py-3 text-[15px] font-semibold text-on-ink focus:left-4"
        >
          {chrome.skip}
        </a>
        {finePointer && <CustomCursor />}
        <ContactModal />
        {exitIntent && <ExitIntentPopup />}
        {loading && <Preloader onComplete={onPreloaderDone} />}
        <SmoothScroll>
          <Header />
          <main id="main" data-preloading={loading ? "" : undefined} data-calm={calm ? "" : undefined}>
            {children}
          </main>
          <Footer />
        </SmoothScroll>
        {/* Starts after the preloader so the hero counters run in view */}
        {!loading && <Motion />}
      </div>
    </LocaleProvider>
  );
}
