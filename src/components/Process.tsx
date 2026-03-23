"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import MagneticButton from "./MagneticButton";
import { trackEvent } from "@/lib/analytics";

const steps = [
  { number: "01", title: "Quick audit", description: "We analyze your needs and current setup." },
  { number: "02", title: "Clear plan", description: "You get a simple, structured solution — no overengineering." },
  { number: "03", title: "Build", description: "We develop fast, with focus on performance." },
  { number: "04", title: "Launch", description: "Your website goes live — ready to bring results." },
  { number: "05", title: "Support", description: "We stay with you if needed." },
];

export default function Process() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".process-label, .process-heading, .process-desc"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".process-step"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  const ref = useReveal(onReveal, 0.06);

  return (
    <section ref={ref} id="process" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="process-label inline-flex items-center gap-2 text-sm font-semibold text-accent uppercase tracking-wider mb-3">
              <span className="w-5 h-px bg-accent" />
              Process
            </p>
            <h2 className="process-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-5 text-balance">
              Simple. Fast. No bullshit.
            </h2>
            <p className="process-desc text-muted mb-10 text-pretty max-w-md text-lg leading-relaxed">
              Clear steps, fast execution, and zero unnecessary complexity.
            </p>
            <div className="process-desc">
              <MagneticButton>
                <button
                  onClick={() => { trackEvent("click_start_project", { section: "process" }); window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } })); }}
                  className="inline-flex items-center gap-2 h-12 px-7 text-sm font-semibold rounded-full bg-foreground text-white hover:bg-foreground/90 transition-all active:scale-[0.97] cursor-pointer"
                >
                  Start a project
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                  </svg>
                </button>
              </MagneticButton>
            </div>
          </div>

          <div className="relative">
            <div className="space-y-0">
              {steps.map((step, i) => (
                <div
                  key={step.number}
                  className={`process-step group relative flex gap-6 py-7 ${i < steps.length - 1 ? "border-b border-border" : ""}`}
                >
                  <div className="relative flex-none">
                    <span className="block w-14 h-14 rounded-2xl bg-accent/[0.08] text-accent font-bold text-xl flex items-center justify-center group-hover:bg-accent/[0.14] transition-colors duration-300">
                      {step.number}
                    </span>
                  </div>
                  <div className="pt-1">
                    <h3 className="font-semibold text-lg tracking-tight mb-1">{step.title}</h3>
                    <p className="text-sm text-muted leading-relaxed text-pretty">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
