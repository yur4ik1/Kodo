"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import MagneticButton from "./MagneticButton";
import { trackEvent } from "@/lib/analytics";
import { prefersReducedMotion } from "@/lib/motion";

const steps = [
  { number: "01", title: "Quick audit", description: "We analyze your needs and current setup." },
  { number: "02", title: "Clear plan", description: "Written scope — UX/UI (if needed), build, milestones, and revision rounds." },
  { number: "03", title: "Design & build", description: "UI/UX when required, then implementation — performance and conversion stay non-negotiable." },
  { number: "04", title: "Launch", description: "Your site or product goes live — documented, tested, and ready to perform." },
  { number: "05", title: "Support", description: "We stay with you if needed — updates, fixes, and new features on a retainer." },
];

export default function Process() {
  const onReveal = useCallback((el: HTMLElement) => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      el.querySelectorAll(".process-head"),
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".process-step"),
      { y: 32, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out", delay: 0.1 }
    );
  }, []);

  const ref = useReveal(onReveal, 0.08);

  return (
    <section ref={ref} id="process" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Sticky heading */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="process-head mb-5">
              <span className="kicker">Process</span>
            </div>
            <h2 className="process-head text-4xl md:text-5xl font-bold tracking-[-0.02em] leading-[1.05] mb-5 text-balance">
              Async by default. No meeting theatre.
            </h2>
            <p className="process-head text-lg text-muted leading-relaxed max-w-md mb-6">
              Clear steps, fast execution, and zero unnecessary complexity.
            </p>

            <p className="process-head max-w-md border-l-2 border-accent/40 pl-4 text-sm text-muted leading-relaxed mb-8">
              <span className="font-semibold text-foreground">What you can expect:</span> a first substantive reply within{" "}
              <strong className="text-foreground font-semibold">24 hours</strong> on business days, scope and deliverables in
              writing before we invoice, and revision rounds exactly as agreed — no surprise add-ons.
            </p>

            <div className="process-head">
              <MagneticButton>
                <button
                  onClick={() => {
                    trackEvent("click_start_project", { section: "process" });
                    window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } }));
                  }}
                  className="btn-violet group h-12 px-7 text-base cursor-pointer"
                >
                  Start a project
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                  </svg>
                </button>
              </MagneticButton>
            </div>
          </div>

          {/* Editorial numbered steps */}
          <div className="border-t border-border">
            {steps.map((step) => (
              <div
                key={step.number}
                className="process-step group grid grid-cols-[auto_1fr] items-baseline gap-5 border-b border-border py-7 md:gap-8 md:py-9"
              >
                <span className="font-display text-4xl md:text-5xl font-bold leading-none tabular-nums text-accent/20 transition-colors duration-300 group-hover:text-accent">
                  {step.number}
                </span>
                <div>
                  <h3 className="mb-2 text-xl md:text-2xl font-bold tracking-[-0.02em]">{step.title}</h3>
                  <p className="text-muted leading-relaxed text-pretty">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
