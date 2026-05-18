"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import ContactModal from "@/components/ContactModal";
import MagneticButton from "@/components/MagneticButton";
import { useReveal } from "@/hooks/useReveal";
import { trackEvent } from "@/lib/analytics";
import Breadcrumbs from "@/components/Breadcrumbs";
import ExitIntentPopup from "@/components/ExitIntentPopup";

/* ─── data ─── */

const features = [
  {
    title: "Custom HubSpot themes",
    description:
      "Themes from approved design files-or we pair UX/UI with HubSpot implementation when you need the full package.",
  },
  {
    title: "Custom modules",
    description:
      "Need specific functionality? We build custom HubSpot modules - pricing tables, interactive tools, dynamic content, anything you need.",
  },
  {
    title: "Full-service delivery",
    description:
      "From signed-off UI to live HubSpot: implementation, custom modules, and CMS setup-async updates the whole way.",
  },
];

const audience = [
  "Marketing teams that need custom HubSpot templates",
  "Companies migrating to HubSpot CMS",
  "Businesses that need custom modules with specific functionality",
  "Agencies looking for a HubSpot development partner",
];

const buildItems = [
  "Themes from design handoff or turnkey UX",
  "Landing page templates",
  "Blog and resource center templates",
  "Custom pricing modules",
  "Interactive product demos",
  "Dynamic content modules",
  "Form and conversion modules",
  "Navigation and header modules",
  "Footer modules",
  "Any custom functionality you need",
];

const steps = [
  { number: "01", title: "Brief, references, or design handoff", description: "Share goals, brand references, or finalized files-we define templates, modules, and CMS behavior before build." },
  { number: "02", title: "We review and send a proposal in 24h", description: "Clear scope, timeline, and price - no guesswork." },
  { number: "03", title: "We build the theme or module", description: "Development with regular async updates so you always know what's happening." },
  { number: "04", title: "You test in HubSpot sandbox", description: "Review everything in your own HubSpot environment before going live." },
  { number: "05", title: "We launch and hand off with documentation", description: "Your team gets full documentation so they can manage everything independently." },
];

const plans = [
  {
    name: "Custom module",
    price: "$500",
    timeline: "3-5 days",
    features: ["Any functionality", "Responsive", "Editable fields", "Documentation"],
    projectType: "HubSpot custom module",
    budget: "< $1,000",
  },
  {
    name: "Landing page template",
    price: "$800",
    timeline: "7-10 days",
    features: ["From approved design", "Mobile responsive", "Editable modules", "1 round of revisions"],
    projectType: "HubSpot theme",
    budget: "$1,000 - $3,000",
  },
  {
    name: "Full HubSpot theme",
    price: "$2,000",
    timeline: "3-4 weeks",
    features: ["Multiple page templates", "Custom modules", "Blog templates", "CMS setup", "Full documentation"],
    projectType: "HubSpot theme",
    budget: "$1,000 - $3,000",
    popular: true,
  },
];

const faqs = [
  {
    q: "Do you only build from Figma?",
    a: "No. We frequently implement from Figma or other specs, and we also run turnkey engagements where we shape UX/UI before HubSpot development. The proposal always states what is design versus dev.",
  },
  {
    q: "Can you match complex layouts in HubSpot?",
    a: "Yes-custom themes and modules support sophisticated marketing layouts. Share your handoff or references and we\u2019ll confirm feasibility in the proposal.",
  },
  {
    q: "Can you build custom functionality in HubSpot?",
    a: "Yes. We build custom modules with any functionality-interactive tools, dynamic content, custom forms, pricing calculators, and more.",
  },
  {
    q: "Do you work with existing HubSpot sites?",
    a: "Yes. We can add new modules to your existing HubSpot site or rebuild the entire theme from scratch.",
  },
  {
    q: "How long does a HubSpot theme take?",
    a: "A single landing page template: 7-10 days. Full theme with multiple templates: 3-4 weeks. Individual custom module: 3-5 days.",
  },
];

/* ─── helpers ─── */

function openContactModal(extra?: Record<string, string>) {
  window.dispatchEvent(
    new CustomEvent("openContactModal", { detail: { mode: "project", ...extra } })
  );
}

/* ─── FAQ accordion item ─── */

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
        <span className="text-base font-semibold group-hover:text-accent transition-colors">
          {q}
        </span>
        <span
          className={`flex-none w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
            open ? "bg-accent rotate-45" : "bg-foreground/[0.06] group-hover:bg-foreground/10"
          }`}
        >
          <svg
            className={`w-3.5 h-3.5 transition-colors ${open ? "text-accent-foreground" : "text-muted"}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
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

/* ─── sections ─── */

function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power4.out" }, delay: 0.3 })
        .from(".hs-hero-badge", { y: 15, opacity: 0, duration: 0.5 })
        .from(".hs-hero-heading", { y: 40, opacity: 0, duration: 0.8 }, "-=0.2")
        .from(".hs-hero-sub", { y: 20, opacity: 0, duration: 0.6 }, "-=0.3")
        .from(".hs-hero-buttons", { y: 15, opacity: 0, duration: 0.5 }, "-=0.3");
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[80vh] flex flex-col justify-center pt-8 pb-20 text-center"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="hs-hero-badge mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-accent animate-blink" />
            <span className="text-muted">HUBSPOT DEVELOPMENT</span>
          </span>
        </div>

        <h1 className="hs-hero-heading text-[2.1rem] sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-[-0.03em] leading-[0.96] mb-8 text-balance">
          Custom HubSpot themes and modules.{" "}
          <span className="text-accent">Built to your exact design.</span>
        </h1>

        <p className="hs-hero-sub text-lg md:text-xl text-muted max-w-2xl mx-auto mb-12 text-pretty leading-relaxed">
          HubSpot themes and modules from approved UI-or turnkey UX plus implementation. Your marketing team gets editable,
          on-brand templates without fighting the CMS.
        </p>

        <div className="hs-hero-buttons flex flex-col sm:flex-row items-center justify-center gap-3">
          <MagneticButton>
            <button
              onClick={() => {
                trackEvent("click_start_project", { section: "hubspot_hero" });
                openContactModal();
              }}
              className="inline-flex items-center gap-2 h-12 px-7 text-base font-semibold rounded-full btn--gold transition-all active:scale-[0.97] cursor-pointer"
            >
              Start a project
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
              </svg>
            </button>
          </MagneticButton>
          <MagneticButton>
            <Link
              href="/#work"
              className="inline-flex items-center h-12 px-7 text-base font-semibold rounded-full border border-border hover:bg-card transition-all cursor-pointer"
            >
              See our work
            </Link>
          </MagneticButton>
          <MagneticButton>
            <button
              onClick={() => {
                trackEvent("click_free_audit", { section: "hubspot_hero" });
                window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "audit" } }));
              }}
              className="inline-flex items-center h-12 px-7 text-base font-semibold rounded-full text-accent hover:bg-accent/5 transition-all cursor-pointer"
            >
              Get a free audit
            </button>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" });
  }, []);
  const ref = useReveal(onReveal);

  const items = ["Custom themes", "Custom modules", "Any functionality", "Handoff or turnkey UX", "HubSpot CMS"];

  return (
    <section ref={ref} className="py-6 border-y border-border">
      <div className="mx-auto max-w-7xl px-6">
        <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-muted">
          {items.map((item, i) => (
            <span key={item} className="flex items-center gap-3">
              {i > 0 && <span className="w-1 h-1 rounded-full bg-border" />}
              {item}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".feat-label, .feat-heading"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".feat-card"),
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out", delay: 0.15 }
    );
  }, []);
  const ref = useReveal(onReveal, 0.08);

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <p className="feat-label inline-flex items-center gap-2 text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            <span className="w-5 h-px bg-accent" />
            What you get
          </p>
          <h2 className="feat-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-4 text-balance">
            Everything you need to launch
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {features.map((f) => (
            <div key={f.title} className="feat-card bg-card border border-border/40 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-3 tracking-tight">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed text-pretty">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AudienceSection() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".aud-label, .aud-heading"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".aud-item"),
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out", delay: 0.2 }
    );
  }, []);
  const ref = useReveal(onReveal, 0.1);

  return (
    <section ref={ref} className="py-24 md:py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mx-auto">
          <p className="aud-label inline-flex items-center gap-2 text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            <span className="w-5 h-px bg-accent" />
            Who is this for
          </p>
          <h2 className="aud-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-10 text-balance">
            Built for teams that move fast
          </h2>
          <ul className="space-y-5">
            {audience.map((item) => (
              <li key={item} className="aud-item flex items-start gap-3 text-lg">
                <svg
                  className="w-5 h-5 text-accent mt-1 flex-none"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function WhatWeBuildSection() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".builds-label, .builds-heading"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".builds-item"),
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power3.out", delay: 0.15 }
    );
  }, []);
  const ref = useReveal(onReveal, 0.08);

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <p className="builds-label inline-flex items-center gap-2 text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            <span className="w-5 h-px bg-accent" />
            What we build
          </p>
          <h2 className="builds-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-4 text-balance">
            From templates to custom tools
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
          {buildItems.map((item) => (
            <div key={item} className="builds-item flex items-start gap-3 text-lg">
              <svg
                className="w-5 h-5 text-accent mt-1 flex-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".process-label, .process-heading, .process-desc"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".process-step"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: "power3.out", delay: 0.2 }
    );
  }, []);
  const ref = useReveal(onReveal, 0.06);

  return (
    <section ref={ref} className="py-24 md:py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="process-label inline-flex items-center gap-2 text-sm font-semibold text-accent uppercase tracking-wider mb-3">
              <span className="w-5 h-px bg-accent" />
              Process
            </p>
            <h2 className="process-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-5 text-balance">
              From signed-off UI to live HubSpot
            </h2>
            <p className="process-desc text-muted mb-10 text-pretty max-w-md text-lg leading-relaxed">
              A clear, efficient process - you always know what&apos;s happening.
            </p>
            <div className="process-desc">
              <MagneticButton>
                <button
                  onClick={() => {
                    trackEvent("click_start_project", { section: "hubspot_process" });
                    openContactModal();
                  }}
                  className="inline-flex items-center gap-2 h-12 px-7 text-sm font-semibold rounded-full btn--gold transition-all active:scale-[0.97] cursor-pointer"
                >
                  Start a project
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                  </svg>
                </button>
              </MagneticButton>
            </div>
          </div>

          <div className="relative">
            <div className="space-y-0">
              {steps.map((step, i) => (
                <div
                  key={step.number}
                  className={`process-step group relative flex gap-6 py-7 ${
                    i < steps.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <div className="relative flex-none">
                    <span className="block w-14 h-14 rounded-2xl bg-accent/[0.08] text-accent font-bold text-xl flex items-center justify-center group-hover:bg-accent/[0.14] transition-colors duration-300">
                      {step.number}
                    </span>
                  </div>
                  <div className="pt-1">
                    <h3 className="font-semibold text-lg tracking-tight mb-1">{step.title}</h3>
                    <p className="text-sm text-muted leading-relaxed text-pretty">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudySection() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelector(".case-card"),
      { scale: 0.96, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".case-el"),
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out", delay: 0.2 }
    );
  }, []);
  const ref = useReveal(onReveal, 0.1);

  const tags = ["Next.js", "HubSpot", "Migration"];

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div
          className="case-card accent-surface-card p-8 md:p-10 lg:p-12"
        >
          <div className="accent-surface-card__wash" aria-hidden />
          <div className="relative z-[1] max-w-2xl">
            <p className="case-el inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-orange-700 mb-4">
              <span className="w-5 h-px bg-orange-500/80" />
              Case study
            </p>
            <h3 className="case-el text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-4 leading-[1.12] text-balance">
              SOAX - migrated from HubSpot to Next.js
            </h3>
            <p className="case-el text-muted text-base md:text-lg leading-relaxed mb-8 text-pretty">
              We know HubSpot inside and out - we&apos;ve both built on it and migrated away
              from it when clients needed more flexibility. This gives us a unique perspective
              on when HubSpot is the right tool and when it&apos;s not.
            </p>
            <div className="case-el flex flex-wrap gap-3 mb-8">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-2xl border border-border/60 bg-card px-4 py-2 text-sm font-semibold text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="case-el">
              <Link
                href="/blog/soax-case-study"
                className="inline-flex items-center gap-2 h-11 px-6 text-sm font-semibold rounded-full btn--gold transition-all active:scale-[0.98]"
              >
                Read the case study
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".pricing-label, .pricing-heading"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".pricing-card"),
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out", delay: 0.15 }
    );
  }, []);
  const ref = useReveal(onReveal, 0.08);

  return (
    <section ref={ref} className="py-24 md:py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="pricing-label inline-flex items-center gap-2 text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            <span className="w-5 h-px bg-accent" />
            Pricing
            <span className="w-5 h-px bg-accent" />
          </p>
          <h2 className="pricing-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-4 text-balance">
            Transparent pricing
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card bg-card border border-border/40 rounded-2xl p-8 relative ${
                plan.popular ? "ring-2 ring-accent shadow-[0_20px_50px_-12px_rgba(28,25,23,0.12)]" : ""
              }`}
            >
              {plan.popular && (
                <span className="pricing-popular-badge absolute -top-3 left-1/2 -translate-x-1/2 z-[2] px-3 py-0.5 rounded-full text-xs font-semibold">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-bold tracking-tight mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-xs text-muted">from</span>
                <span className="text-3xl font-extrabold tracking-tight">{plan.price}</span>
              </div>
              <p className="text-sm text-muted mb-6">{plan.timeline}</p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/80">
                    <svg
                      className="w-4 h-4 text-accent mt-0.5 flex-none"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => {
                  trackEvent("click_pricing_cta", { plan: plan.name, page: "hubspot" });
                  openContactModal({ projectType: plan.projectType, budget: plan.budget });
                }}
                className="w-full h-11 rounded-full text-sm font-semibold btn--gold transition-all active:scale-[0.98] cursor-pointer"
              >
                Start for {plan.price}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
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
    <section ref={ref} className="py-24 md:py-32">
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

        <div className="bg-card border border-border/40 rounded-2xl p-6 md:p-8">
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

function BottomCTA() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelector(".cta-box"),
      { scale: 0.94, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".cta-el"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out", delay: 0.2 }
    );
  }, []);
  const ref = useReveal(onReveal, 0.1);

  return (
    <section ref={ref} className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="cta-box accent-surface-card p-8 md:p-10 lg:p-12 text-center">
          <div className="accent-surface-card__wash" aria-hidden />
          <div className="relative z-[1] mx-auto max-w-2xl">
            <p className="cta-el inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-orange-700 mb-4">
              <span className="w-5 h-px bg-orange-500/80" />
              Get started
            </p>
            <h2 className="cta-el text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-4 text-balance leading-[1.12]">
              Need a custom HubSpot theme or module?
            </h2>
            <p className="cta-el text-muted text-base md:text-lg max-w-xl mx-auto mb-8 text-pretty">
              Tell us what you need - we&apos;ll get back within 24 hours. From $500.
            </p>
            <div className="cta-el">
              <MagneticButton>
                <button
                  onClick={() => {
                    trackEvent("click_start_project", { section: "hubspot_bottom_cta" });
                    openContactModal();
                  }}
                  className="inline-flex items-center gap-2 h-11 px-6 text-sm font-semibold rounded-full btn--gold transition-all active:scale-[0.98] cursor-pointer"
                >
                  Start a project
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                  </svg>
                </button>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── page ─── */

export default function HubSpotDevelopmentPage() {
  return (
    <div>
      <CustomCursor />
      <ContactModal />
      <ExitIntentPopup />
      <SmoothScroll>
        <Header />
        <main>
          <Breadcrumbs items={[{ label: "HubSpot Development" }]} />
          <HeroSection />
          <TrustBar />
          <FeaturesSection />
          <AudienceSection />
          <WhatWeBuildSection />
          <ProcessSection />
          <CaseStudySection />
          <PricingSection />
          <FAQSection />
          <BottomCTA />
        </main>
        <Footer />
      </SmoothScroll>
    </div>
  );
}
