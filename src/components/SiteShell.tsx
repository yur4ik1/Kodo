"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Header from "./Header";
import Footer from "./Footer";
import ContactModal from "./ContactModal";
import Motion from "./Motion";
import Preloader from "./Preloader";
import SmoothScroll, { lockScroll } from "./SmoothScroll";

const CustomCursor = dynamic(() => import("./CustomCursor"), { ssr: false });
const ExitIntentPopup = dynamic(() => import("./ExitIntentPopup"), { ssr: false });

/* The preloader plays once per full page load, never on client navigation */
let hasLoadedOnce = false;

type Props = {
  children: ReactNode;
  /** Wordmark preloader on desktop first load (homepage) */
  preloader?: boolean;
  /** "Before you go" audit popup */
  exitIntent?: boolean;
};

/* Page chrome shared by every route: header, footer, contact modal, smooth
   scroll, cursor, motion runtime. Page sections render as children. */
export default function SiteShell({ children, preloader = false, exitIntent = false }: Props) {
  const [loading, setLoading] = useState(preloader && !hasLoadedOnce);

  /* Whichever page loads first, later client navigations skip the preloader */
  useEffect(() => {
    hasLoadedOnce = true;
  }, []);

  useEffect(() => {
    if (loading) return lockScroll();
  }, [loading]);

  const onPreloaderDone = useCallback(() => setLoading(false), []);

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 -left-[9999px] z-[200] rounded-full bg-cream px-[18px] py-3 text-[15px] font-semibold text-ink focus:left-4"
      >
        Skip to content
      </a>
      <CustomCursor />
      <ContactModal />
      {exitIntent && <ExitIntentPopup />}
      {loading && <Preloader onComplete={onPreloaderDone} />}
      <SmoothScroll>
        <Header />
        <main id="main" data-preloading={loading ? "" : undefined}>
          {children}
        </main>
        <Footer />
      </SmoothScroll>
      {/* Starts after the preloader so the hero counters run in view */}
      {!loading && <Motion />}
    </>
  );
}
