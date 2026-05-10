"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import MagneticButton from "./MagneticButton";
import { trackEvent } from "@/lib/analytics";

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
        <div className="value-box premium-panel rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Aurora animated background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div
              className="absolute w-[500px] h-[500px] rounded-full opacity-[0.09] blur-[100px]"
              style={{
                background: "radial-gradient(circle, rgba(217, 119, 87, 0.5), transparent 70%)",
                top: "-20%",
                left: "-10%",
                animation: "orbFloat1 12s ease-in-out infinite",
              }}
            />
            <div
              className="absolute w-[400px] h-[400px] rounded-full opacity-[0.06] blur-[90px]"
              style={{
                background: "radial-gradient(circle, rgba(232, 152, 115, 0.35), transparent 70%)",
                bottom: "-15%",
                right: "-5%",
                animation: "orbFloat2 15s ease-in-out infinite",
              }}
            />
            <div
              className="absolute w-[350px] h-[350px] rounded-full opacity-[0.05] blur-[100px]"
              style={{
                background: "radial-gradient(circle, rgba(217, 119, 87, 0.4), transparent 70%)",
                top: "30%",
                left: "50%",
                animation: "orbFloat3 18s ease-in-out infinite",
              }}
            />
          </div>
          <div className="relative">
            <p className="value-label inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-orange-300 mb-4">
              <span className="w-5 h-px bg-orange-300" />
              Value
            </p>
            <h2 className="value-heading text-3xl md:text-5xl font-bold leading-[1.05] mb-5 text-balance text-white">
              We don&apos;t just build websites - we build systems.
            </h2>
            <p className="value-copy text-neutral-300 text-lg max-w-3xl leading-relaxed">
              Great UX and great engineering should ship together. We pair clear product design with performance,
              scalability, and conversion-minded builds-so pretty doesn&apos;t come at the cost of results.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Performance", "Scalability", "Business results"].map((pill) => (
                <span
                  key={pill}
                  className="value-pill inline-flex px-4 py-2 rounded-full bg-black/35 text-sm font-medium border border-white/10 text-white/90"
                >
                  {pill}
                </span>
              ))}
            </div>
            <div className="value-pill mt-10">
              <MagneticButton>
                <button
                  onClick={() => { trackEvent("click_start_project", { section: "value_block" }); window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } })); }}
                  className="inline-flex items-center gap-2 h-12 px-8 text-base font-semibold rounded-full btn--gold transition-all active:scale-[0.97] cursor-pointer"
                >
                  Start a project
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" /></svg>
                </button>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
