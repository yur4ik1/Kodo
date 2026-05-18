"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import dynamic from "next/dynamic";
import MagneticButton from "./MagneticButton";
import { trackEvent } from "@/lib/analytics";

const FluidCanvas = dynamic(() => import("./FluidCanvas"), { ssr: false });

export default function Hero({ skipDelay = false }: { skipDelay?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stat1Ref = useRef<HTMLSpanElement>(null);
  const stat2Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.out", force3D: true },
        delay: skipDelay ? 0 : 1.4,
      });

      if (isMobile) {
        gsap.set(".hero-underline path", { strokeDashoffset: 0 });
        tl.from(".hero-badge", { y: 15, opacity: 0, duration: 0.4 })
          .from(".hero-word", { y: 40, opacity: 0, duration: 0.6, stagger: 0.04 }, "-=0.15")
          .from(".hero-sub", { y: 15, opacity: 0, duration: 0.5 }, "-=0.2")
          .from(".hero-buttons", { y: 10, opacity: 0, duration: 0.4 }, "-=0.2")
          .from(".hero-note", { y: 8, opacity: 0, duration: 0.3 }, "-=0.15")
          .add(() => animateCounters(), "-=0.3");
      } else {
        tl.from(".hero-badge", { y: 15, opacity: 0, duration: 0.5 })
          .from(".hero-word", { y: 120, opacity: 0, duration: 1.2, stagger: 0.06 }, "-=0.2")
          .fromTo(".hero-underline path", { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, "-=0.5")
          .from(".hero-sub", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4")
          .from(".hero-buttons", { y: 15, opacity: 0, duration: 0.5 }, "-=0.3")
          .from(".hero-note", { y: 10, opacity: 0, duration: 0.4 }, "-=0.2")
          .add(() => animateCounters(), "-=0.4");
      }

      function animateCounters() {
        const counters = [
          { ref: stat1Ref, target: 50, suffix: "+" },
          { ref: stat2Ref, target: 24, suffix: "h" },
        ];
        counters.forEach(({ ref, target, suffix }) => {
          if (!ref.current) return;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.2,
            ease: "power2.out",
            onUpdate: () => {
              if (ref.current) ref.current.textContent = `${Math.round(obj.val)}${suffix}`;
            },
          });
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, [skipDelay]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 bg-background text-foreground overflow-hidden"
    >
      <div className="absolute inset-0 z-0" aria-hidden="true" suppressHydrationWarning>
        <div className="hidden md:block w-full h-full" suppressHydrationWarning>
          <FluidCanvas key="light" className="w-full h-full" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 w-full text-center">
        <div className="hero-badge mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-accent animate-blink" />
            <span className="text-muted">Senior-led studio - Webflow, HubSpot, React</span>
          </span>
        </div>

        <div className="mb-8">
          <h1 className="text-[clamp(2.5rem,7.5vw+0.5rem,3rem)] md:text-6xl lg:text-7xl font-extrabold tracking-[-0.035em] md:tracking-[-0.03em] leading-[0.94] md:leading-[0.96] text-balance">
            <span className="inline-block overflow-hidden">
              <span className="hero-word inline-block">Measured speed,</span>
            </span>{" "}
            <span className="relative inline-block">
              <span className="inline-block overflow-hidden">
                <span className="hero-word inline-block bg-gradient-to-r from-[#e89873] to-[#d97757] bg-clip-text text-transparent">
                  not slide decks.
                </span>
              </span>
              <svg
                className="hero-underline absolute left-[-4%] w-[108%] pointer-events-none text-accent"
                style={{ bottom: "0.02em", height: "0.15em" }}
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8.5C20 3.5 45 2 70 5.5C95 9 120 4 145 6.5C165 8.5 185 4 198 6"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="300"
                  strokeDashoffset="300"
                />
              </svg>
            </span>
          </h1>
        </div>

        <p className="hero-sub text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 text-pretty leading-relaxed">
          Design and engineering for teams that care about Core Web Vitals, conversion, and shipping on a deadline.
        </p>

        <div className="hero-buttons flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <MagneticButton>
            <button onClick={() => { trackEvent("click_start_project", { section: "hero" }); window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } })); }} className="inline-flex items-center gap-2 h-12 px-7 text-base font-semibold rounded-full btn--gold transition-all active:scale-[0.97] cursor-pointer">
              Start a project
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
              </svg>
            </button>
          </MagneticButton>
          <MagneticButton>
            <a href="#work" className="inline-flex items-center h-12 px-7 text-base font-semibold rounded-full border border-border hover:bg-card transition-all cursor-pointer">
              See our work
            </a>
          </MagneticButton>
        </div>

        <p className="hero-note text-sm text-muted max-w-md mx-auto">
          You work with people who write the scope and ship the code - not a rotating account team.
        </p>

        <div className="hero-note mt-10 flex flex-col items-center gap-5">
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-6 sm:gap-x-6 sm:gap-y-3 max-w-lg sm:max-w-none mx-auto">
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <span ref={stat1Ref} className="text-2xl font-extrabold tracking-tight tabular-nums">0+</span>
              <span className="text-xs text-muted leading-tight text-left">client launches<br />tracked in-house</span>
            </div>
            <span className="w-px h-8 bg-border hidden sm:block" />
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <span ref={stat2Ref} className="text-2xl font-extrabold tracking-tight tabular-nums">0h</span>
              <span className="text-xs text-muted leading-tight text-left">first substantive<br />reply window</span>
            </div>
            <span className="w-px h-8 bg-border hidden sm:block" />
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <span className="text-2xl font-extrabold tracking-tight tabular-nums">3×</span>
              <span className="text-xs text-muted leading-tight text-left">load-time gain<br />(SOAX, documented)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
