"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import ContactModal from "@/components/ContactModal";

const Services = dynamic(() => import("@/components/Services"));
const Projects = dynamic(() => import("@/components/Projects"));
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

  return (
    <>
      <CustomCursor />
      <ContactModal />
      {loading && <Preloader onComplete={handlePreloaderComplete} />}
      <SmoothScroll>
        <Header />
        <main>
          <Hero />

          <Services />
          <Projects />
          <ValueBlock />
          <Process />
          {/* <Testimonials /> */}
          {/* <Pricing /> */}
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
