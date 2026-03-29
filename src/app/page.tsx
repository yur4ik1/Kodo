"use client";

import { useState, useCallback, useEffect } from "react";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import ContactModal from "@/components/ContactModal";

const Services = dynamic(() => import("@/components/Services"));
const Pricing = dynamic(() => import("@/components/Pricing"));
const Projects = dynamic(() => import("@/components/Projects"));
const SocialProof = dynamic(() => import("@/components/SocialProof"));
const ValueBlock = dynamic(() => import("@/components/ValueBlock"));
const Process = dynamic(() => import("@/components/Process"));
const FAQ = dynamic(() => import("@/components/FAQ"));
const Contact = dynamic(() => import("@/components/Contact"));
const Footer = dynamic(() => import("@/components/Footer"));

export default function Home() {
  const [loading, setLoading] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setLoading(false);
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
      <CustomCursor />
      <ContactModal />
      {loading && <Preloader onComplete={handlePreloaderComplete} />}
      <SmoothScroll>
        <Header />
        <main>
          <Hero />

          <section className="py-6 border-y border-border overflow-hidden">
            <div className="mx-auto max-w-5xl flex flex-wrap items-center justify-center gap-x-4 md:gap-x-6 gap-y-2 text-xs md:text-sm text-muted font-medium">
              <span>50+ projects delivered</span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted/40" />
              <span>4+ years experience</span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted/40" />
              <span>Clients in US, UK, Germany</span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted/40" />
              <span>Reply within 24h</span>
            </div>
          </section>

          <Services />
          <Projects />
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
