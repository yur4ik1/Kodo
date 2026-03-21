"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import MagneticButton from "./MagneticButton";

const steps = [
  { number: "01", title: "Brief", description: "You fill a short form describing your project, goals and timeline. We review everything and come back with questions or a proposal within 24 hours." },
  { number: "02", title: "Proposal & kickoff", description: "You get a clear scope, price and timeline. 50% upfront to start. No vague estimates — you know exactly what you're getting." },
  { number: "03", title: "Development", description: "We build with regular async updates via Loom or Notion. You see progress daily without scheduling a single call." },
  { number: "04", title: "Review & revisions", description: "Two rounds of revisions included. We iterate until every detail is right — not just \"good enough.\"" },
  { number: "05", title: "Handoff & launch", description: "Clean handoff with full documentation. Your team can manage the site independently from day one." },
];

export default function Process() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(el.querySelectorAll(".process-label, .process-heading, .process-desc"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" });
    gsap.fromTo(el.querySelectorAll(".process-step"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out", delay: 0.15 });
  }, []);

  const ref = useReveal(onReveal, 0.06);

  return (
    <section ref={ref} id="process" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="process-label text-sm font-semibold text-accent uppercase tracking-wider mb-3">Process</p>
            <h2 className="process-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-5 text-balance">
              Simple, async-friendly process
            </h2>
            <p className="process-desc text-muted mb-10 text-pretty max-w-md text-lg leading-relaxed">
              No unnecessary meetings. We keep things clear and moving — you always know what&apos;s happening.
            </p>
            <div className="process-desc">
              <MagneticButton>
                <button onClick={() => window.dispatchEvent(new Event("openContactModal"))} className="inline-flex items-center gap-2 h-11 px-6 text-sm font-semibold rounded-full bg-foreground text-white hover:bg-foreground/90 transition-all active:scale-[0.97] cursor-pointer">
                  Start a project
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                  </svg>
                </button>
              </MagneticButton>
            </div>
          </div>

          <div className="space-y-2">
            {steps.map((step) => (
              <div key={step.number} className="process-step group flex gap-5 p-6 rounded-2xl hover:bg-card hover:border-border border border-transparent hover:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.06)] transition-all duration-400 cursor-default">
                <div className="flex-none w-11 h-11 rounded-full bg-foreground/5 text-foreground/40 font-bold text-sm flex items-center justify-center group-hover:bg-foreground group-hover:text-white transition-all duration-300">
                  {step.number}
                </div>
                <div>
                  <h3 className="font-semibold mb-1.5 text-base">{step.title}</h3>
                  <p className="text-sm text-muted text-pretty leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
