"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import MagneticButton from "./MagneticButton";
import { trackEvent } from "@/lib/analytics";

const faqs = [
  {
    q: "Do I need a finished design file (e.g. Figma) to start?",
    a: "No. We offer full turnkey design and development-from goals and references through UI/UX and build-or implementation-only when your Figma or other handoff is already approved. Scope, timeline, and revision rounds are fixed in writing before work begins.",
  },
  {
    q: "How much does a website cost?",
    a: "A landing page starts at $500, a multi-page site from $1,000, React apps from $3,000. We send a clear quote within 24 hours after you describe your project.",
  },
  {
    q: "How long does it take?",
    a: "Landing page: 7-10 days. Multi-page site: 2-3 weeks. React app: 3-5 weeks. We always agree on a deadline upfront.",
  },
  {
    q: "How do design and development work together?",
    a: "We scope UI/UX and engineering as one roadmap. You can hire us for a full turnkey engagement or for development only when your design is ready. Deliverables and revision rounds are agreed before kickoff-no surprise add-ons.",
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
          <svg className={`w-3.5 h-3.5 transition-colors ${open ? "text-accent-foreground" : "text-muted"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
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
              Pricing, timelines, and how we run design + development engagements.
            </p>



            <div className="faq-heading mt-10">
              <p className="text-sm font-semibold mb-3">Still have questions?</p>
              <MagneticButton>
                <button
                  onClick={() => { trackEvent("click_start_project", { section: "after_faq" }); window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } })); }}
                  className="inline-flex items-center gap-2 h-12 px-7 text-sm font-semibold rounded-full btn--gold transition-all active:scale-[0.97] cursor-pointer"
                >
                  Let&apos;s talk
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" /></svg>
                </button>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-card border border-border/60 rounded-[2rem] p-6 md:p-10 shadow-[0_20px_50px_-12px_rgba(28,25,23,0.08)]">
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
