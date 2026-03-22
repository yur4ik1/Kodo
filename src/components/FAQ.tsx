"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";

const faqs = [
  {
    q: "How much does it cost?",
    a: "Every project is different, so we don't have fixed prices. After you describe your project, we'll send you a clear quote within 24 hours — exact scope, timeline, and price. No hidden fees, no surprises.",
  },
  {
    q: "Do I need to provide a Figma design?",
    a: "For Webflow projects, yes — we build from your existing Figma files. If you don't have one, we can recommend designers we regularly work with.",
  },
  {
    q: "How do we communicate during the project?",
    a: "Fully async — Notion updates and Loom videos. No calls required unless you prefer them. You'll always know what's happening.",
  },
  {
    q: "What if I need changes after launch?",
    a: "Minor fixes within 14 days are free. For bigger changes or ongoing work, the monthly retainer plan is the best option.",
  },
  {
    q: "How do I pay?",
    a: "50% upfront, 50% on delivery. We accept bank transfers and Wise. Retainer plans are billed monthly.",
  },
  {
    q: "How long does a Webflow site take?",
    a: "Landing page: 7–10 days. Multi-page site: 2–3 weeks. React app: 3–5 weeks depending on scope.",
  },
  {
    q: "Can you work with my existing Webflow site?",
    a: "Yes, we can jump into any existing project for updates, improvements, or a complete rebuild.",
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
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-6 text-left gap-4 group cursor-pointer"
      >
        <span className="text-base font-semibold group-hover:text-accent transition-colors">{q}</span>
        <span className={`flex-none w-6 h-6 rounded-full border border-border flex items-center justify-center transition-all duration-300 ${open ? "bg-foreground border-foreground rotate-45" : "group-hover:border-foreground/30"}`}>
          <svg className={`w-3 h-3 transition-colors ${open ? "text-white" : "text-muted"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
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
    gsap.fromTo(el.querySelectorAll(".faq-label, .faq-heading"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" });
    gsap.fromTo(el.querySelectorAll(".faq-item"), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: "power3.out", delay: 0.15 });
  }, []);

  const ref = useReveal(onReveal, 0.1);

  return (
    <section ref={ref} id="faq" className="py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-16">
          <p className="faq-label text-sm font-semibold text-accent uppercase tracking-wider mb-3">FAQ</p>
          <h2 className="faq-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] text-balance">
            Questions? Answers.
          </h2>
        </div>

        <div>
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
