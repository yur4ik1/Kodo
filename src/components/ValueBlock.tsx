"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import MagneticButton from "./MagneticButton";
import AccentSurface from "./AccentSurface";
import { trackEvent } from "@/lib/analytics";
import { prefersReducedMotion } from "@/lib/motion";

const pillars = ["Core Web Vitals", "Conversion paths", "Editor-friendly CMS"];

export default function ValueBlock() {
  const onReveal = useCallback((el: HTMLElement) => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      el.querySelector(".value-box"),
      { y: 32, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".value-item"),
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.15 }
    );
  }, []);

  const ref = useReveal(onReveal, 0.1);

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <AccentSurface className="value-box">
          <div className="value-item mb-5">
            <span className="kicker">Value</span>
          </div>

          <h2 className="value-item text-4xl md:text-5xl font-bold tracking-[-0.02em] leading-[1.05] text-balance max-w-3xl mb-5">
            Pretty is easy. Fast, measurable, and maintainable is the job.
          </h2>

          <p className="value-item text-lg text-muted leading-relaxed text-pretty max-w-2xl mb-9">
            We treat UX, performance, and conversion as one system — not three handoffs. If it wins in Figma but fails Lighthouse or edits, we did not finish.
          </p>

          <div className="grid gap-3 sm:grid-cols-3 mb-9">
            {pillars.map((pill) => (
              <div
                key={pill}
                className="value-item flex items-center gap-2.5 rounded-[20px] bg-card ring-1 ring-inset ring-accent/15 px-5 py-4"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden />
                <p className="text-sm font-semibold text-foreground">{pill}</p>
              </div>
            ))}
          </div>

          <MagneticButton className="value-item">
            <button
              type="button"
              onClick={() => {
                trackEvent("click_start_project", { section: "value_block" });
                window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } }));
              }}
              className="btn-ink group h-12 px-7 text-base cursor-pointer"
            >
              Start a project
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
              </svg>
            </button>
          </MagneticButton>
        </AccentSurface>
      </div>
    </section>
  );
}
