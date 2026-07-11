"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import dynamic from "next/dynamic";
import MagneticButton from "./MagneticButton";
import { trackEvent } from "@/lib/analytics";
import { prefersReducedMotion } from "@/lib/motion";

const FluidCanvas = dynamic(() => import("./FluidCanvas"), { ssr: false });

export default function Hero({ skipDelay = false }: { skipDelay?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const targets = section.querySelectorAll(".hero-badge, .hero-word, .hero-sub, .hero-cta");

    /* Reduced motion: everything simply visible. */
    if (prefersReducedMotion()) {
      gsap.set(targets, { clearProps: "all", opacity: 1, y: 0, yPercent: 0 });
      return;
    }

    /* Preloader still up (skipDelay=false): keep the hero hidden and wait.
       Running the entrance now would double it once the preloader hands off. */
    if (!skipDelay) {
      gsap.set(targets, { opacity: 0 });
      return;
    }

    /* Preloader gone (or none): play the entrance exactly once. */
    const isMobile = window.innerWidth < 768;
    const wordDur = isMobile ? 0.6 : 1.05;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out", force3D: true } });
      tl.fromTo(".hero-badge", { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 })
        .fromTo(".hero-word", { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: wordDur, stagger: 0.08, ease: "power4.out" }, "-=0.2")
        .fromTo(".hero-sub", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.5")
        .fromTo(".hero-cta", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.35");
    }, sectionRef);
    return () => ctx.revert();
  }, [skipDelay]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 bg-background text-foreground overflow-hidden"
    >
      {/* Ambient background: interactive fluid + soft drifting violet orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true" suppressHydrationWarning>
        <div className="hidden md:block absolute inset-0" suppressHydrationWarning>
          <FluidCanvas key="light" className="w-full h-full" />
        </div>
        <div
          className="hero-orb-1 absolute top-[2%] left-[4%] w-[40vw] h-[40vw] rounded-full blur-[90px] opacity-[0.5]"
          style={{ background: "radial-gradient(circle, rgba(169,129,255,0.5), transparent 68%)" }}
        />
        <div
          className="hero-orb-2 absolute -bottom-[8%] right-[2%] w-[36vw] h-[36vw] rounded-full blur-[100px] opacity-[0.4]"
          style={{ background: "radial-gradient(circle, rgba(122,64,237,0.38), transparent 68%)" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 w-full text-center">
        <div className="hero-badge mb-9 flex justify-center">
          <span className="badge-soft">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-blink" />
            <span className="font-semibold">Senior-led studio</span>
            <span className="text-muted">— Webflow, HubSpot, React</span>
          </span>
        </div>

        <h1 className="mb-7 text-[clamp(2.75rem,8vw,5.5rem)] font-bold tracking-[-0.03em] leading-[0.95] text-balance">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="hero-word inline-block">Measured speed,</span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="hero-word inline-block">not slide decks.</span>
          </span>
        </h1>

        <p className="hero-sub text-lg md:text-xl text-muted max-w-2xl mx-auto mb-9 text-pretty leading-relaxed">
          Design and engineering for teams that care about Core Web Vitals, conversion, and shipping on a deadline.
        </p>

        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
          <MagneticButton>
            <button
              onClick={() => { trackEvent("click_start_project", { section: "hero" }); window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } })); }}
              className="btn-violet h-13 px-8 text-base cursor-pointer"
            >
              Start a project
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
              </svg>
            </button>
          </MagneticButton>
          <MagneticButton>
            <a
              href="#work"
              className="group inline-flex items-center gap-1.5 h-13 px-7 text-base font-semibold rounded-full border border-border bg-card/50 text-foreground hover:bg-card transition-all cursor-pointer"
            >
              See our work
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
              </svg>
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
