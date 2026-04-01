"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import MagneticButton from "./MagneticButton";
import { trackEvent } from "@/lib/analytics";

const faqs = [
  {
    q: "Do I need a Figma design to start?",
    a: "Not necessarily. If you have a Figma file ready, we'll build from it. If not, we offer full design + development packages.",
  },
  {
    q: "How much does a website cost?",
    a: "A landing page starts at $500, a multi-page site from $1,000, React apps from $3,000. We send a clear quote within 24 hours after you describe your project.",
  },
  {
    q: "How long does it take?",
    a: "Landing page: 7–10 days. Multi-page site: 2–3 weeks. React app: 3–5 weeks. We always agree on a deadline upfront.",
  },
  {
    q: "What if I need design too?",
    a: "We work with a designer and offer full-service packages - from idea to launched product.",
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes. We have monthly retainer plans for updates, improvements, and new features.",
  },
  {
    q: "How do we communicate during the project?",
    a: "Via Notion and Loom updates. You always know what's happening without scheduling calls.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    gsap.to(contentRef.current, {
      height: open ? contentRef.current.scrollHeight : 0,
      duration: 0.4,
      ease: "power3.inOut",
    });
  }, [open]);

  return (
    <div className="border-b border-border last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-6 text-left gap-4 group cursor-pointer"
      >
        <span className="text-base font-semibold group-hover:text-accent transition-colors">{q}</span>
        <span className={`flex-none w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${open ? "bg-accent rotate-45" : "bg-foreground/[0.06] group-hover:bg-foreground/10"}`}>
          <svg className={`w-3.5 h-3.5 transition-colors ${open ? "text-white" : "text-muted"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      <div ref={contentRef} className="overflow-hidden" style={{ height: 0 }}>
        <p className="pb-6 text-sm text-muted leading-relaxed max-w-2xl">{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".faq-label, .faq-heading"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".faq-item"),
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out", delay: 0.15 }
    );
  }, []);

  const ref = useReveal(onReveal, 0.1);

  return (
    <section ref={ref} id="faq" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <p className="faq-label inline-flex items-center gap-2 text-sm font-semibold text-accent uppercase tracking-wider mb-3">
              <span className="w-5 h-px bg-accent" />
              Support
            </p>
            <h2 className="faq-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] text-balance mb-6">
              Common questions
            </h2>
            <p className="faq-heading text-muted text-lg mb-12 max-w-md">
              Everything you need to know about the product, billing, and our workflow.
            </p>

            {/* Abstract animated Illustration */}
            <div className="faq-heading relative w-full aspect-square max-w-[280px] hidden md:block opacity-80 mix-blend-multiply dark:mix-blend-screen">
              <div className="absolute inset-0 bg-accent/20 blur-[60px] rounded-full animate-pulse-slow"></div>
              <svg className="w-full h-full animate-[spin_40s_linear_infinite]" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g className="origin-center">
                  <path d="M100 10C149.706 10 190 50.2944 190 100C190 149.706 149.706 190 100 190C50.2944 190 10 149.706 10 100C10 50.2944 50.2944 10 100 10Z" stroke="var(--color-accent)" strokeWidth="1" strokeDasharray="4 8" className="opacity-30 animate-[spin_20s_linear_infinite_reverse] origin-center" />
                  <path d="M100 25C141.421 25 175 58.5786 175 100C175 141.421 141.421 175 100 175C58.5786 175 25 141.421 25 100C25 58.5786 58.5786 25 100 25Z" stroke="currentColor" strokeWidth="2" className="text-border origin-center" />
                  <path d="M100 40C133.137 40 160 66.8629 160 100C160 133.137 133.137 160 100 160C66.8629 160 40 133.137 40 100C40 66.8629 66.8629 40 100 40Z" stroke="var(--color-accent)" strokeWidth="2" className="opacity-50 origin-center animate-[spin_10s_linear_infinite]" />
                  <ellipse cx="100" cy="100" rx="90" ry="30" stroke="currentColor" strokeWidth="1" transform="rotate(45 100 100)" className="text-border" />
                  <ellipse cx="100" cy="100" rx="90" ry="30" stroke="currentColor" strokeWidth="1" transform="rotate(-45 100 100)" className="text-border" />
                  <ellipse cx="100" cy="100" rx="90" ry="30" stroke="var(--color-accent)" strokeWidth="1.5" transform="rotate(90 100 100)" className="opacity-70" />
                  {/* Glowing core */}
                  <circle cx="100" cy="100" r="10" fill="var(--color-accent)" className="animate-pulse" />
                </g>
              </svg>
            </div>

            <div className="faq-heading mt-10">
              <p className="text-sm font-semibold mb-3">Still have questions?</p>
              <MagneticButton>
                <button
                  onClick={() => { trackEvent("click_start_project", { section: "after_faq" }); window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } })); }}
                  className="inline-flex items-center gap-2 h-12 px-7 text-sm font-semibold rounded-full bg-foreground text-white hover:bg-foreground/90 transition-all active:scale-[0.97] cursor-pointer"
                >
                  Let&apos;s talk
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" /></svg>
                </button>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-card border border-border/60 rounded-[2rem] p-6 md:p-10 shadow-sm">
              {faqs.map((faq) => (
                <div key={faq.q} className="faq-item">
                  <FAQItem q={faq.q} a={faq.a} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
