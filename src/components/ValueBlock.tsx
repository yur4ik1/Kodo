"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";

export default function ValueBlock() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelector(".value-box"),
      { scale: 0.96, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".value-label, .value-heading, .value-copy, .value-pill"),
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  const ref = useReveal(onReveal, 0.1);

  return (
    <section ref={ref} className="py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="value-box rounded-3xl bg-foreground text-white p-8 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent pointer-events-none" />
          <div className="relative">
            <p className="value-label inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/60 mb-4">
              <span className="w-5 h-px bg-accent" />
              Value
            </p>
            <h2 className="value-heading text-3xl md:text-5xl font-bold leading-[1.05] mb-5 text-balance">
              We don&apos;t just build websites — we build systems.
            </h2>
            <p className="value-copy text-white/75 text-lg max-w-3xl leading-relaxed">
              Most agencies focus on design. We focus on performance, scalability, and real business
              results. Because a beautiful website that doesn&apos;t convert is useless.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Performance", "Scalability", "Business results"].map((pill) => (
                <span
                  key={pill}
                  className="value-pill inline-flex px-4 py-2 rounded-full bg-white/10 text-sm font-medium border border-white/15"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
