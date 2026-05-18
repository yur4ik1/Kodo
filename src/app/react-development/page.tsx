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
    title: "SaaS interfaces",
    description:
      "Dashboards, admin panels, and customer-facing UIs-UX-led when you need it, or built to match your design system.",
  },
  {
    title: "Full-stack integrations",
    description:
      "Supabase, Stripe, OAuth, third-party APIs - we wire up the backend so everything just works.",
  },
  {
    title: "Clean, scalable code",
    description:
      "TypeScript, modular architecture, tested components - built for your team to maintain and extend.",
  },
];

const audience = [
  "SaaS founders building their first product",
  "Startups that need more than a website",
  "Teams migrating from legacy tech to modern stack",
];

const steps = [
  { number: "01", title: "Discovery call", description: "We understand your product, users, and technical requirements." },
  { number: "02", title: "Architecture & proposal", description: "You get a clear plan - tech stack, timeline, and milestones." },
  { number: "03", title: "Sprint-based development", description: "We build in weekly sprints with demos and async updates." },
  { number: "04", title: "Testing & iteration", description: "QA, performance testing, and your feedback baked into every cycle." },
  { number: "05", title: "Launch & handoff", description: "Deployed, documented, and ready for your team to own." },
];

const plans = [
  {
    name: "React Web App",
    price: "$3,000",
    timeline: "3-5 weeks",
    features: [
      "Custom React / Next.js",
      "Auth, Stripe, Supabase",
      "Dashboard or SaaS interface",
      "2 rounds of revisions",
      "30 days post-launch support",
    ],
    projectType: "React app",
    budget: "$3,000 - $8,000",
  },
  {
    name: "Custom project",
    price: "Custom",
    timeline: "Timeline varies",
    features: [
      "Complex integrations",
      "Multi-tenant architecture",
      "Migration from legacy stack",
      "Dedicated project lead",
      "Ongoing support available",
    ],
    projectType: "Custom project",
    budget: "$8,000+",
    isCustom: true,
  },
];

const faqs = [
  {
    q: "Do you design the product UI or only build it?",
    a: "Both. We can lead UX/UI for dashboards and marketing surfaces, or build strictly from your components and design system. Roles and deliverables are defined in the proposal.",
  },
  {
    q: "What tech stack do you use?",
    a: "React and Next.js with TypeScript. For backends we typically use Supabase or custom Node.js APIs. Payments go through Stripe. We pick the best tools for your project - no unnecessary complexity.",
  },
  {
    q: "Can you migrate our existing app?",
    a: "Yes. We\u2019ve migrated apps from WordPress, legacy PHP, and older React codebases to modern Next.js. We audit your current setup, plan the migration path, and execute without downtime.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Absolutely. We offer monthly retainer plans for bug fixes, new features, and performance improvements. Most clients stay with us after launch.",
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
        .from(".rx-hero-badge", { y: 15, opacity: 0, duration: 0.5 })
        .from(".rx-hero-heading", { y: 40, opacity: 0, duration: 0.8 }, "-=0.2")
        .from(".rx-hero-sub", { y: 20, opacity: 0, duration: 0.6 }, "-=0.3")
        .from(".rx-hero-buttons", { y: 15, opacity: 0, duration: 0.5 }, "-=0.3");
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[80vh] flex flex-col justify-center pt-8 pb-20 text-center"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="rx-hero-badge mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-accent animate-blink" />
            <span className="text-muted">REACT DEVELOPMENT</span>
          </span>
        </div>

        <h1 className="rx-hero-heading text-[2.1rem] sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-[-0.03em] leading-[0.96] mb-8 text-balance">
          Custom React apps.{" "}
          <span className="text-accent">Built to scale.</span>
        </h1>

        <p className="rx-hero-sub text-lg md:text-xl text-muted max-w-2xl mx-auto mb-12 text-pretty leading-relaxed">
          We build React and Next.js web apps for startups and SaaS - from MVP to production,
          with clean code, real integrations, and fast delivery.
        </p>

        <div className="rx-hero-buttons flex flex-col sm:flex-row items-center justify-center gap-3">
          <MagneticButton>
            <button
              onClick={() => {
                trackEvent("click_start_project", { section: "react_hero" });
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
                trackEvent("click_free_audit", { section: "react_hero" });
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

  const items = ["3-5 weeks delivery", "React / Next.js", "Supabase", "Stripe", "OAuth", "TypeScript"];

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
            Production-ready from day one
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
            Built for teams that need real software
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

const reactCaseStudies = [
  {
    title: "SOAX - 3× faster after migration",
    body:
      "We migrated SOAX's marketing site from a legacy stack to Next.js with Storyblok CMS. The result: 3× faster page loads, better SEO rankings, and a content workflow the marketing team actually enjoys using.",
    tags: ["Next.js", "Storyblok", "Performance"],
    href: "https://soax.com",
    cta: "Visit soax.com",
  },
  {
    title: "God of Prompt - built for product storytelling",
    body:
      "A React / Next.js marketing site with modular sections, fast performance, and polished interactions - structured for growth and easy iteration as the product evolved.",
    tags: ["React", "Next.js", "Performance"],
    href: "https://www.godofprompt.ai/",
    cta: "Visit godofprompt.ai",
  },
] as const;

function CaseStudySection() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".case-label, .case-heading"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".case-card"),
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "power3.out", delay: 0.15 }
    );
  }, []);
  const ref = useReveal(onReveal, 0.08);

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <p className="case-label inline-flex items-center gap-2 text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            <span className="w-5 h-px bg-accent" />
            Case study
          </p>
          <h2 className="case-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-4 text-balance">
            Results that speak for themselves
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
          {reactCaseStudies.map((study) => (
            <div
              key={study.title}
              className="case-card bg-card border border-border/40 rounded-2xl p-8 md:p-10 flex flex-col h-full"
            >
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-balance">{study.title}</h3>
              <p className="text-muted leading-relaxed mb-6 text-pretty flex-1">{study.body}</p>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full bg-accent/[0.08] text-accent text-xs font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={study.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline mt-auto"
              >
                {study.cta}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </a>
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
              Structured sprints. Real progress.
            </h2>
            <p className="process-desc text-muted mb-10 text-pretty max-w-md text-lg leading-relaxed">
              We work in focused cycles - you see real output every week.
            </p>
            <div className="process-desc">
              <MagneticButton>
                <button
                  onClick={() => {
                    trackEvent("click_start_project", { section: "react_process" });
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
    <section ref={ref} className="py-24 md:py-32">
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

        <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {plans.map((plan) => (
            <div key={plan.name} className="pricing-card bg-card border border-border/40 rounded-2xl p-8">
              <h3 className="text-lg font-bold tracking-tight mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-1">
                {!plan.isCustom && <span className="text-xs text-muted">from</span>}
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
                  trackEvent("click_pricing_cta", { plan: plan.name, page: "react" });
                  openContactModal({ projectType: plan.projectType, budget: plan.budget });
                }}
                className="w-full h-11 rounded-full text-sm font-semibold btn--gold transition-all active:scale-[0.98] cursor-pointer"
              >
                {plan.isCustom ? "Get a quote" : `Start for ${plan.price}`}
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
    <section ref={ref} className="py-24 md:py-32 bg-surface">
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
              Ready to build your React app?
            </h2>
            <p className="cta-el text-muted text-base md:text-lg max-w-xl mx-auto mb-8 text-pretty">
              From $3,000. First response within 24 hours. No calls required.
            </p>
            <div className="cta-el">
              <MagneticButton>
                <button
                  onClick={() => {
                    trackEvent("click_start_project", { section: "react_bottom_cta" });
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

export default function ReactDevelopmentPage() {
  return (
    <>
      <CustomCursor />
      <ContactModal />
      <ExitIntentPopup />
      <SmoothScroll>
        <Header />
        <main>
          <Breadcrumbs items={[{ label: "React Development" }]} />
          <HeroSection />
          <TrustBar />
          <FeaturesSection />
          <AudienceSection />
          <CaseStudySection />
          <ProcessSection />
          <PricingSection />
          <FAQSection />
          <BottomCTA />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
