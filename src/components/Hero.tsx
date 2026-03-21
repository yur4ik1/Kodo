"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import dynamic from "next/dynamic";
import MagneticButton from "./MagneticButton";

const FluidCanvas = dynamic(() => import("./FluidCanvas"), { ssr: false });

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
        delay: 2.6,
      });

      tl.from(".hero-badge", { y: 20, opacity: 0, duration: 0.6 })
        .from(".hero-word", { y: 120, opacity: 0, duration: 1.2, stagger: 0.06 }, "-=0.3")
        .fromTo(".hero-underline path", { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, "-=0.4")
        .from(".hero-sub", { y: 30, opacity: 0, filter: "blur(8px)", duration: 0.8 }, "-=0.6")
        .from(".hero-buttons", { y: 20, opacity: 0, filter: "blur(4px)", duration: 0.6 }, "-=0.4")
        .from(".hero-note", { y: 15, opacity: 0, filter: "blur(4px)", duration: 0.5 }, "-=0.2");
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const words = [
    { text: "Websites", highlight: false },
    { text: "designed", highlight: false },
    { text: "&", highlight: false },
    { text: "built", highlight: false },
    { text: "faster", highlight: true },
    { text: "with", highlight: false },
    { text: "us", highlight: false },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 bg-background text-foreground overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <FluidCanvas className="w-full h-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 w-full text-center">
        <div className="hero-badge mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-accent animate-blink" />
            <span className="text-muted">Available for new projects</span>
          </span>
        </div>

        <div className="mb-8">
          <h1 className="text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold tracking-[-0.03em] leading-[0.95]">
            {words.map((word, i) =>
              word.highlight ? (
                <span key={i} className="relative inline-block mr-[0.25em]">
                  <span className="inline-block overflow-hidden">
                    <span className="hero-word inline-block text-accent">{word.text}</span>
                  </span>
                  <svg
                    className="hero-underline absolute left-[-4%] w-[108%] pointer-events-none"
                    style={{ bottom: '0.02em', height: '0.15em' }}
                    viewBox="0 0 200 12"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 8.5C20 3.5 45 2 70 5.5C95 9 120 4 145 6.5C165 8.5 185 4 198 6"
                      stroke="currentColor"
                      className="text-accent"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray="300"
                      strokeDashoffset="300"
                    />
                  </svg>
                </span>
              ) : (
                <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
                  <span className="hero-word inline-block">{word.text}</span>
                </span>
              )
            )}
          </h1>
        </div>

        <p className="hero-sub text-lg md:text-xl text-muted max-w-xl mx-auto mb-12 text-pretty leading-relaxed">
          We design and build high-performing Webflow &amp; React websites for startups, SaaS companies, and agencies — on time, every time.
        </p>

        <div className="hero-buttons flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <MagneticButton>
            <button onClick={() => window.dispatchEvent(new Event("openContactModal"))} className="inline-flex items-center gap-2 h-12 px-7 text-base font-semibold rounded-full bg-foreground text-background hover:bg-foreground/90 transition-all active:scale-[0.97] cursor-pointer">
              Start a project
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
              </svg>
            </button>
          </MagneticButton>
          <MagneticButton>
            <a href="#work" className="inline-flex items-center h-12 px-7 text-base font-semibold rounded-full border border-border hover:bg-card transition-all">
              See our work
            </a>
          </MagneticButton>
        </div>

        <p className="hero-note text-sm text-muted">
          No calls needed &middot; Async-friendly &middot; Reply within 24h
        </p>
      </div>
    </section>
  );
}
