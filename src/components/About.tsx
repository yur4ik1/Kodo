"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";

const stats = [
  { number: "5", suffix: "+", label: "Years of experience" },
  { number: "50", suffix: "+", label: "Projects delivered" },
  { number: "2", suffix: "wk", label: "Avg. Webflow turnaround" },
  { number: "100", suffix: "%", label: "Async-friendly" },
];

export default function About() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(el.querySelectorAll(".stats-label, .stats-heading"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" });
    gsap.fromTo(el.querySelectorAll(".stat-card"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out", delay: 0.15 });
  }, []);

  const ref = useReveal(onReveal, 0.1);

  return (
    <section ref={ref} id="about" className="py-20 md:py-28 bg-surface">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 max-w-3xl">
          <p className="stats-label text-sm font-semibold text-accent uppercase tracking-wider mb-3">By the numbers</p>
          <h2 className="stats-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] text-balance">
            5 years. Dozens of projects. Zero missed deadlines.
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card text-center p-8 md:p-10 rounded-2xl bg-card border border-border">
              <div className="text-4xl md:text-5xl font-extrabold tracking-[-0.03em] mb-2" style={{ fontFamily: 'var(--font-bricolage), system-ui, sans-serif' }}>
                {stat.number}<span className="text-accent">{stat.suffix}</span>
              </div>
              <p className="text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
