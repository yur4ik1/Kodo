"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import MagneticButton from "./MagneticButton";
import AccentSurface from "./AccentSurface";
import { trackEvent } from "@/lib/analytics";

const pillars = ["Core Web Vitals", "Conversion paths", "Editor-friendly CMS"];

export default function ValueBlock() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelector(".value-box"),
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".value-label, .value-heading, .value-copy, .value-pill"),
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.15 }
    );
  }, []);

  const ref = useReveal(onReveal, 0.1);

  return (
    <section ref={ref} className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <AccentSurface className="value-box">
          <p className="value-label inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-orange-700 mb-4">
            <span className="w-5 h-px bg-orange-500/80" />
            Value
          </p>
          <h2 className="value-heading text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-balance leading-[1.12] mb-4 max-w-3xl">
            Pretty is easy. Fast, measurable, and maintainable is the job.
          </h2>
          <p className="value-copy text-muted text-base md:text-lg leading-relaxed text-pretty max-w-2xl mb-8">
            We treat UX, performance, and conversion as one system - not three handoffs. If it wins in Figma but fails Lighthouse or edits, we did not finish.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            {pillars.map((pill) => (
              <div
                key={pill}
                className="value-pill flex-1 rounded-2xl border border-border/60 bg-card px-5 py-4 text-center sm:text-left"
              >
                <p className="text-sm font-semibold text-foreground">{pill}</p>
              </div>
            ))}
          </div>
          <div className="value-pill">
            <MagneticButton>
              <button
                onClick={() => {
                  trackEvent("click_start_project", { section: "value_block" });
                  window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } }));
                }}
                className="inline-flex items-center gap-2 h-11 px-6 text-sm font-semibold rounded-full btn--gold transition-all active:scale-[0.98] cursor-pointer"
              >
                Start a project
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                </svg>
              </button>
            </MagneticButton>
          </div>
        </AccentSurface>
      </div>
    </section>
  );
}
