"use client";

import { useCallback, useRef } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import { trackEvent } from "@/lib/analytics";

const plans = [
  {
    name: "Landing page",
    price: "$500",
    timeline: "7–10 days",
    popular: false,
    projectType: "Landing page",
    budget: "< $1,000",
    features: [
      "Up to 5 sections",
      "Mobile responsive",
      "Basic SEO setup",
      "1 round of revisions",
    ],
  },
  {
    name: "Multi-page website",
    price: "$1,000",
    timeline: "2–3 weeks",
    popular: true,
    projectType: "Multi-page site",
    budget: "$1,000 – $3,000",
    features: [
      "Up to 10 pages",
      "CMS setup",
      "Animations & interactions",
      "2 rounds of revisions",
      "14 days post-launch support",
    ],
  },
  {
    name: "HubSpot Theme",
    price: "$800",
    timeline: "7–10 days",
    popular: false,
    projectType: "HubSpot theme",
    budget: "$1,000 – $3,000",
    features: [
      "Custom theme from Figma",
      "Reusable modules",
      "CMS setup",
      "1 round of revisions",
    ],
  },
  {
    name: "React Web App",
    price: "$3,000",
    timeline: "3–5 weeks",
    popular: false,
    projectType: "React web app",
    budget: "$3,000 – $8,000",
    features: [
      "Custom React / Next.js",
      "Auth, Stripe, Supabase",
      "Dashboard or SaaS interface",
      "2 rounds of revisions",
      "30 days post-launch support",
    ],
  },
];

type Plan = (typeof plans)[number];

function GlowCard({ plan }: { plan: Plan }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !glowRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.opacity = "1";
    glowRef.current.style.background = `radial-gradient(300px circle at ${x}px ${y}px, var(--color-accent), transparent 70%)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (glowRef.current) glowRef.current.style.opacity = "0";
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`pricing-card relative rounded-2xl p-8 bg-white transition-shadow duration-300 ${plan.popular ? "ring-2 ring-accent shadow-lg" : "hover:shadow-lg"}`}
    >
      <div
        ref={glowRef}
        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 pointer-events-none"
        style={{ opacity: 0, mixBlendMode: "soft-light" }}
      />
      {plan.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent text-white text-xs font-bold uppercase tracking-wider">
          Popular
        </span>
      )}
      <div className="relative z-[1]">
        <h3 className="text-lg font-bold tracking-tight mb-1">{plan.name}</h3>
        <div className="flex items-baseline gap-1 mb-1">
          <span className="text-xs text-muted">from</span>
          <span className="text-3xl font-extrabold tracking-tight">{plan.price}</span>
        </div>
        <p className="text-sm text-muted mb-6">{plan.timeline}</p>

        <ul className="space-y-3 mb-8">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/80">
              <svg className="w-4 h-4 text-accent mt-0.5 flex-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {f}
            </li>
          ))}
        </ul>

        <button
          onClick={() => { trackEvent("click_pricing_cta", { plan: plan.name }); window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project", projectType: plan.projectType, budget: plan.budget } })); }}
          className={`w-full h-11 rounded-full text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${plan.popular ? "bg-accent text-white hover:bg-accent/90" : "bg-foreground text-white hover:bg-foreground/90"}`}
        >
          Start for {plan.price}
        </button>
      </div>
    </div>
  );
}

export default function Pricing() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".pricing-label, .pricing-heading, .pricing-sub"),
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
    <section ref={ref} id="pricing" className="py-24 md:py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="pricing-label inline-flex items-center gap-2 text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            <span className="w-5 h-px bg-accent" />
            Pricing
            <span className="w-5 h-px bg-accent" />
          </p>
          <h2 className="pricing-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-4 text-balance">
            Simple pricing
          </h2>
          <p className="pricing-sub text-muted text-lg">
            No hidden fees. No surprises.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((plan) => (
            <GlowCard key={plan.name} plan={plan} />
          ))}
        </div>

        <p className="pricing-sub text-center text-sm text-muted mt-8">
          Need design too? We offer full-service packages.{" "}
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } }))}
            className="text-accent hover:underline cursor-pointer font-medium"
          >
            Get in touch for a custom quote.
          </button>
        </p>
      </div>
    </section>
  );
}
