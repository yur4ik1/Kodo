"use client";

import { useCallback } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import { trackEvent } from "@/lib/analytics";
import { prefersReducedMotion } from "@/lib/motion";

const metrics = [
  { value: "3×", label: "Faster page loads" },
  { value: "42%", label: "Organic traffic (3 mo.)" },
  { value: "28%", label: "Conversion on key pages" },
];

export default function CaseHighlight() {
  const onReveal = useCallback((el: HTMLElement) => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      el.querySelectorAll(".ch-head"),
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".ch-metric"),
      { y: 32, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out", delay: 0.15 }
    );
  }, []);

  const ref = useReveal(onReveal, 0.08);

  return (
    <section ref={ref} id="case-study" className="py-24 md:py-32 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="float-card p-8 md:p-12 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="ch-head mb-5">
                <span className="kicker">Featured case study</span>
              </div>
              <h2 className="ch-head text-4xl md:text-5xl font-bold tracking-[-0.02em] leading-[1.05] text-balance mb-5">
                SOAX — from slow HubSpot to a fast Next.js marketing site
              </h2>
              <p className="ch-head text-lg text-muted leading-relaxed text-pretty max-w-xl mb-8">
                HubSpot was costing them speed; we rebuilt on Next.js + headless CMS. Load
                times, organic traffic, and key-page conversions moved together — Core Web
                Vitals green (LCP under 2s). Full methodology in the write-up.
              </p>
              <div className="ch-head flex flex-wrap items-center gap-3">
                <Link
                  href="/blog/soax-case-study"
                  onClick={() => trackEvent("click_case_study", { section: "case_highlight" })}
                  className="btn-ink group h-12 px-7 text-base"
                >
                  Read the case study
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                  </svg>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    trackEvent("click_start_project", { section: "case_highlight" });
                    window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } }));
                  }}
                  className="inline-flex items-center h-12 px-7 text-base font-semibold rounded-full border border-border bg-card/50 text-foreground hover:bg-card transition-colors active:scale-[0.98] cursor-pointer"
                >
                  Plan a similar rebuild
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="ch-metric rounded-[20px] border border-border bg-surface px-6 py-5"
                >
                  <p className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em] leading-none text-foreground">
                    {m.value}
                  </p>
                  <p className="text-sm text-muted mt-2 leading-snug">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
