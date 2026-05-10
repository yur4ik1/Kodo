"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReveal } from "@/hooks/useReveal";
import MagneticButton from "./MagneticButton";
import { trackEvent } from "@/lib/analytics";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { number: "01", title: "Quick audit", description: "We analyze your needs and current setup." },
  { number: "02", title: "Clear plan", description: "Written scope - UX/UI (if needed), build, milestones, and revision rounds." },
  { number: "03", title: "Design & build", description: "UI/UX when required, then implementation - performance and conversion stay non-negotiable." },
  { number: "04", title: "Launch", description: "Your site or product goes live - documented, tested, and ready to perform." },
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
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!timelineRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      // Animate the progress line growing as user scrolls
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.5,
          },
        }
      );

      // Activate each dot as the line reaches it
      const dots = timelineRef.current!.querySelectorAll(".timeline-dot");
      dots.forEach((dot, i) => {
        gsap.to(dot, {
          scale: 1,
          backgroundColor: "var(--color-accent)",
          scrollTrigger: {
            trigger: dot,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
          duration: 0.4,
          ease: "back.out(2)",
        });

        // Pulse ring animation
        const ring = dot.querySelector(".dot-ring");
        if (ring) {
          gsap.to(ring, {
            scale: 1.8,
            opacity: 0,
            scrollTrigger: {
              trigger: dot,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
            duration: 0.6,
            ease: "power2.out",
            delay: 0.15,
          });
        }
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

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
              Async by default. No meeting theatre.
            </h2>
            <p className="process-desc text-muted mb-4 text-pretty max-w-md text-lg leading-relaxed">
              Clear steps, fast execution, and zero unnecessary complexity.
            </p>
            <p className="process-desc text-muted mb-10 text-pretty max-w-md text-sm leading-relaxed border-l-2 border-accent/30 pl-4">
              <span className="font-medium text-foreground/90">What you can expect:</span> first substantive reply within{" "}
              <strong className="text-foreground font-semibold">24 hours</strong> on business days, scope and deliverables
              in writing before we invoice, and revision rounds exactly as agreed - no surprise add-ons.
            </p>
            <div className="process-desc">
              <MagneticButton>
                <button
                  onClick={() => { trackEvent("click_start_project", { section: "process" }); window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } })); }}
                  className="inline-flex items-center gap-2 h-12 px-7 text-sm font-semibold rounded-full btn--gold transition-all active:scale-[0.97] cursor-pointer"
                >
                  Start a project
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                  </svg>
                </button>
              </MagneticButton>
            </div>
          </div>

          <div ref={timelineRef} className="relative md:pl-10">
            {/* Animated progress line */}
            <div className="absolute left-[15px] top-[56px] bottom-[56px] w-[2px] bg-border hidden md:block">
              <div
                ref={lineRef}
                className="absolute inset-0 w-full bg-accent origin-top"
                style={{ transformOrigin: "top", transform: "scaleY(0)" }}
              />
            </div>

            <div className="space-y-0">
              {steps.map((step, i) => (
                <div
                  key={step.number}
                  className={`process-step group relative flex gap-6 py-7 ${i < steps.length - 1 ? "border-b border-border md:border-b-0" : ""}`}
                >
                  {/* Timeline dot */}
                  <div className="timeline-dot absolute left-[-32.5px] top-[47.5px] w-[17px] h-[17px] rounded-full bg-border border-4 border-background z-10 hidden md:flex items-center justify-center" style={{ transform: "scale(0.6)" }}>
                    <div className="dot-ring absolute w-[240%] h-[240%] rounded-full bg-accent/20" />
                  </div>
                  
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
