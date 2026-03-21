"use client";

import { useState, useCallback } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import ContactModal from "@/components/ContactModal";

export default function Home() {
  const [loading, setLoading] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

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
            <div className="mx-auto max-w-4xl flex flex-wrap items-center justify-center gap-x-4 md:gap-x-6 gap-y-2 text-xs md:text-sm text-muted font-medium">
              <span>5+ years of experience</span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted/40" />
              <span>50+ projects delivered</span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted/40" />
              <span>Webflow &amp; React agency</span>
            </div>
          </section>
          <Services />
          <Projects />
          <Process />
          <Testimonials />
          <Pricing />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
