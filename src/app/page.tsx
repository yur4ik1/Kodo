"use client";

import { useState, useCallback, useEffect, useLayoutEffect } from "react";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import ContactModal from "@/components/ContactModal";

const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });

function DesktopCustomCursor() {
  const [show, setShow] = useState(false);
  useLayoutEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const apply = () => setShow(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  if (!show) return null;
  return <CustomCursor />;
}

const Services = dynamic(() => import("@/components/Services"));
const Pricing = dynamic(() => import("@/components/Pricing"));
const Projects = dynamic(() => import("@/components/Projects"));
const CaseHighlight = dynamic(() => import("@/components/CaseHighlight"));
const SocialProof = dynamic(() => import("@/components/SocialProof"));
const ValueBlock = dynamic(() => import("@/components/ValueBlock"));
const Process = dynamic(() => import("@/components/Process"));
const FAQ = dynamic(() => import("@/components/FAQ"));
const Contact = dynamic(() => import("@/components/Contact"));
const Footer = dynamic(() => import("@/components/Footer"));
const ExitIntentPopup = dynamic(() => import("@/components/ExitIntentPopup"), { ssr: false });
const StickyMobileCTA = dynamic(() => import("@/components/StickyMobileCTA"), { ssr: false });

/* Resets on page refresh (JS reloads), persists during client-side navigation */
let hasLoadedOnce = false;

export default function Home() {
  const [loading, setLoading] = useState(!hasLoadedOnce);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    if (!hasLoadedOnce && window.innerWidth < 768) {
      hasLoadedOnce = true;
      setLoading(false);
    }
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setLoading(false);
    hasLoadedOnce = true;
  }, []);

  useEffect(() => {
    if (!loading) return;

    const { getLenis } = require("@/components/SmoothScroll");
    const lenis = getLenis();
    if (lenis) lenis.stop();

    const prevent = (e: Event) => e.preventDefault();
    const preventKey = (e: KeyboardEvent) => {
      const keys = ["ArrowUp", "ArrowDown", "Space", "PageUp", "PageDown", "Home", "End"];
      if (keys.includes(e.code)) e.preventDefault();
    };

    document.addEventListener("wheel", prevent, { passive: false });
    document.addEventListener("touchmove", prevent, { passive: false });
    document.addEventListener("keydown", preventKey);

    return () => {
      document.removeEventListener("wheel", prevent);
      document.removeEventListener("touchmove", prevent);
      document.removeEventListener("keydown", preventKey);
      const l = getLenis();
      if (l) l.start();
    };
  }, [loading]);

  return (
    <>
      <DesktopCustomCursor />
      <ContactModal />
      <ExitIntentPopup />
      <StickyMobileCTA />
      {loading && <Preloader onComplete={handlePreloaderComplete} />}
      <SmoothScroll>
        <Header />
        <main>
          <Hero skipDelay={!loading} />

          <Services />
          <Projects />
          <CaseHighlight />
          <SocialProof />
          <ValueBlock />
          <Process />
          <Pricing />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
