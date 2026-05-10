"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";

const testimonials = [
  {
    quote: "Kodo delivered our Webflow site ahead of schedule and matched the approved design pixel-for-pixel. The async workflow was seamless-no unnecessary calls, just great work.",
    name: "Alex P.",
    title: "Founder, TechStart",
    initials: "AP",
  },
  {
    quote: "We needed a React dashboard fast. The Kodo team understood the requirements from a brief alone and shipped a clean, scalable app in under 3 weeks. Will hire again.",
    name: "Sarah K.",
    title: "Product Manager, DataFlow",
    initials: "SK",
  },
  {
    quote: "I've worked with agencies that take 3 months to do what Kodo does in 2 weeks. Responsive, communicative, and the code quality is excellent.",
    name: "Marcus W.",
    title: "CEO, GrowthLab",
    initials: "MW",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 mb-5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4 fill-accent text-accent" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(el.querySelectorAll(".testimonials-label, .testimonials-heading"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" });
    gsap.fromTo(el.querySelectorAll(".testimonial-card"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out", delay: 0.15 });
  }, []);

  const ref = useReveal(onReveal, 0.08);

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <p className="testimonials-label text-sm font-semibold text-accent uppercase tracking-wider mb-3">Testimonials</p>
          <h2 className="testimonials-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1]">
            What clients say about working with us
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card bg-card rounded-2xl p-7 border border-border hover:border-foreground/15 hover:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.08)] transition-all duration-500 cursor-default">
              <Stars />
              <p className="text-[15px] leading-relaxed mb-8 text-pretty">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">{t.initials}</div>
                <div>
                  <p className="text-sm font-semibold leading-tight">{t.name}</p>
                  <p className="text-xs text-muted mt-0.5">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
