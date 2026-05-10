"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import MagneticButton from "./MagneticButton";
import { trackEvent } from "@/lib/analytics";

export default function Contact() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelector(".contact-box"),
      { scale: 0.94, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".contact-el"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  const ref = useReveal(onReveal, 0.1);

  return (
    <section ref={ref} id="contact" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="contact-box premium-panel px-6 py-12 md:px-16 md:py-20 text-center overflow-hidden rounded-2xl md:rounded-[2.5rem] relative">
          {/* Aurora animated background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl md:rounded-[2.5rem]">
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
            <h2 className="contact-el text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-5 text-balance leading-[1.1]">
              Let&apos;s build something that actually works
            </h2>
            <p className="contact-el text-neutral-300 max-w-2xl mx-auto mb-8 text-pretty text-lg">
              From $500. Turnkey design + build or dev from handoff-first response within 24 hours. No calls required.
            </p>
         
            <div className="contact-el">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <MagneticButton>
                  <button
                    onClick={() => { trackEvent("click_get_audit", { section: "contact" }); window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "audit" } })); }}
                    className="inline-flex items-center gap-2 h-12 px-8 text-base font-semibold rounded-full btn--gold transition-all active:scale-[0.97] cursor-pointer"
                  >
                    Get a free audit
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                    </svg>
                  </button>
                </MagneticButton>
                <MagneticButton>
                  <button
                    onClick={() => { trackEvent("click_start_project", { section: "contact" }); window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } })); }}
                    className="inline-flex items-center h-12 px-8 text-base font-semibold rounded-full border border-white/25 text-white hover:bg-white/10 transition-all active:scale-[0.97] cursor-pointer"
                  >
                    Start your project
                  </button>
                </MagneticButton>
              </div>
            </div>
            <div className="contact-el flex items-center justify-center gap-3 mt-8">
              <MagneticButton strength={0.3}>
                <a href="https://t.me/yur4ik_69" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/18 hover:scale-110 flex items-center justify-center transition-all duration-300" aria-label="Telegram">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                </a>
              </MagneticButton>
              <MagneticButton strength={0.3}>
                <a href="https://wa.me/380675455731" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/18 hover:scale-110 flex items-center justify-center transition-all duration-300" aria-label="WhatsApp">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                </a>
              </MagneticButton>
              <MagneticButton strength={0.3}>
                <a href="https://www.linkedin.com/in/yurii-kachan-37919a224/" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/18 hover:scale-110 flex items-center justify-center transition-all duration-300" aria-label="LinkedIn">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
              </MagneticButton>
            </div>

            <div className="contact-el flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mt-8">
              {["No hidden fees", "24h first reply", "50+ projects delivered"].map((badge) => (
                <span key={badge} className="flex items-center gap-1.5 text-sm text-white/50">
                  <svg className="w-3.5 h-3.5 text-accent flex-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
