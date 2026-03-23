"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";

const faqs = [
  {
    q: "How fast can you build a website?",
    a: "Most projects are delivered in 2-4 weeks.",
  },
  {
    q: "Do I need a design?",
    a: "Not necessarily. We can work with your design or create a simple, effective layout.",
  },
  {
    q: "How do I know what I need - Webflow or React?",
    a: "We help you choose the right solution based on your goals. No unnecessary complexity.",
  },
  {
    q: "Can you improve my existing site?",
    a: "Yes - we often optimize and rebuild underperforming websites.",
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
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-16">
          <p className="faq-label inline-flex items-center gap-2 mx-auto text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            <span className="w-5 h-px bg-accent" />
            FAQ
            <span className="w-5 h-px bg-accent" />
          </p>
          <h2 className="faq-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] text-balance">
            Questions? Answers.
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-6 md:p-8">
          {faqs.map((faq) => (
            <div key={faq.q} className="faq-item">
              <FAQItem q={faq.q} a={faq.a} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
