"use client";

import { useCallback } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import { trackEvent } from "@/lib/analytics";

const metrics = [
  { value: "3×", label: "Faster page loads" },
  { value: "42%", label: "Organic traffic (3 mo.)" },
  { value: "28%", label: "Conversion on key pages" },
];

export default function CaseHighlight() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".ch-label, .ch-heading, .ch-copy, .ch-metric, .ch-cta"),
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: "power3.out" }
    );
  }, []);

  const ref = useReveal(onReveal, 0.08);

  return (
    <section ref={ref} id="case-study" className="py-16 md:py-20 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="accent-surface-card p-8 md:p-10 lg:p-12">
          <div className="accent-surface-card__wash" aria-hidden />
          <div className="relative z-[1] grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="ch-label inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-orange-700 dark:text-orange-300 mb-4">
                <span className="w-5 h-px bg-orange-500/80" />
                Featured case study
              </p>
              <h2 className="ch-heading text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-balance leading-[1.12] mb-4">
                SOAX - from slow HubSpot to a fast Next.js marketing site
              </h2>
              <p className="ch-copy text-muted text-base md:text-lg leading-relaxed text-pretty max-w-2xl mb-8">
                HubSpot was costing them speed; we rebuilt on Next.js + headless CMS. Load times, organic traffic, and key-page
                conversions moved together - Core Web Vitals green (LCP under 2s). Full methodology in the write-up.
              </p>
              <div className="ch-cta flex flex-wrap gap-3">
                <Link
                  href="/blog/soax-case-study"
                  onClick={() => trackEvent("click_case_study", { section: "case_highlight" })}
                  className="inline-flex items-center gap-2 h-11 px-6 text-sm font-semibold rounded-full btn--gold transition-all active:scale-[0.98]"
                >
                  Read the case study
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                  </svg>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    trackEvent("click_start_project", { section: "case_highlight" });
                    window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } }));
                  }}
                  className="inline-flex items-center h-11 px-6 text-sm font-semibold rounded-full border border-border text-foreground hover:bg-foreground/[0.04] transition-all active:scale-[0.98] cursor-pointer"
                >
                  Plan a similar rebuild
                </button>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:min-w-[220px]">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="ch-metric rounded-2xl border border-border/60 bg-background/60 dark:bg-black/25 px-5 py-4 text-center lg:text-left"
                >
                  <p className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">{m.value}</p>
                  <p className="text-xs text-muted mt-1">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
