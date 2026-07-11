"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import MagneticButton from "./MagneticButton";
import { trackEvent } from "@/lib/analytics";
import { prefersReducedMotion } from "@/lib/motion";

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
    const node = contentRef.current;
    if (!node) return;

    // Reduced motion: snap open/closed, no tween.
    if (prefersReducedMotion()) {
      node.style.height = open ? "auto" : "0px";
      node.style.opacity = open ? "1" : "0";
      return;
    }

    let cancelled = false;

    // Measure + reveal only once fonts are ready, so the answer's height is
    // correct (measuring before webfonts swap in gives a short, clipped panel).
    const animate = () => {
      if (cancelled || !contentRef.current) return;
      const el = contentRef.current;
      gsap.killTweensOf(el);
      if (open) {
        gsap.fromTo(
          el,
          { height: 0, opacity: 0 },
          {
            height: "auto",
            opacity: 1,
            duration: 0.5,
            ease: "power3.out",
            onComplete: () => {
              if (contentRef.current) contentRef.current.style.height = "auto";
            },
          }
        );
      } else {
        gsap.to(el, { height: 0, opacity: 0, duration: 0.4, ease: "power3.inOut" });
      }
    };

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(animate);
    } else {
      animate();
    }

    return () => {
      cancelled = true;
    };
  }, [open]);

  return (
    <div className="border-b border-border/70 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="group flex w-full items-center justify-between gap-5 py-5 md:py-6 text-left cursor-pointer"
      >
        <span className="text-base md:text-lg font-semibold tracking-[-0.01em] transition-colors group-hover:text-accent">
          {q}
        </span>
        <span
          className={`flex-none grid place-items-center w-9 h-9 rounded-full transition-colors duration-300 ${
            open ? "bg-accent text-white" : "bg-accent/10 text-accent group-hover:bg-accent/15"
          }`}
        >
          <svg
            className={`w-4 h-4 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      <div ref={contentRef} className="overflow-hidden" style={{ height: 0, opacity: 0 }}>
        <p className="pb-6 -mt-1 max-w-xl text-sm md:text-[15px] text-muted leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const onReveal = useCallback((el: HTMLElement) => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      el.querySelectorAll(".faq-head"),
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".faq-card"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", delay: 0.15 }
    );
  }, []);

  const ref = useReveal(onReveal, 0.1);

  return (
    <section ref={ref} id="faq" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Sticky heading rail */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <div className="faq-head mb-5">
              <span className="kicker">Support</span>
            </div>
            <h2 className="faq-head text-4xl md:text-5xl font-bold tracking-[-0.02em] leading-[1.05] text-balance mb-5">
              Common questions
            </h2>
            <p className="faq-head text-lg text-muted leading-relaxed max-w-md mb-10">
              Pricing, timelines, and how we run design + development engagements.
            </p>

            <div className="faq-head">
              <p className="text-sm font-semibold mb-4">Still have questions?</p>
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => {
                    trackEvent("click_start_project", { section: "after_faq" });
                    window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } }));
                  }}
                  className="btn-violet group h-12 px-7 text-base cursor-pointer"
                >
                  Let&apos;s talk
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                  </svg>
                </button>
              </MagneticButton>
            </div>
          </div>

          {/* Accordion card */}
          <div className="lg:col-span-7">
            <div className="faq-card float-card px-6 md:px-9 py-2 md:py-3">
              {faqs.map((faq) => (
                <FAQItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
