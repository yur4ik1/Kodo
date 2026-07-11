"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import { trackEvent } from "@/lib/analytics";
import { prefersReducedMotion } from "@/lib/motion";

const plans = [
  {
    name: "Landing page",
    price: "$500",
    timeline: "7-10 days",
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
    timeline: "2-3 weeks",
    popular: true,
    projectType: "Multi-page site",
    budget: "$1,000 - $3,000",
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
    timeline: "7-10 days",
    popular: false,
    projectType: "HubSpot theme",
    budget: "$1,000 - $3,000",
    features: [
      "Custom theme from design handoff",
      "Reusable modules",
      "CMS setup",
      "1 round of revisions",
    ],
  },
  {
    name: "React Web App",
    price: "$3,000",
    timeline: "3-5 weeks",
    popular: false,
    projectType: "React app",
    budget: "$3,000 - $8,000",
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

function CheckIcon({ className }: { className: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const handleClick = () => {
    trackEvent("click_pricing_cta", { plan: plan.name });
    window.dispatchEvent(
      new CustomEvent("openContactModal", {
        detail: { mode: "project", projectType: plan.projectType, budget: plan.budget },
      })
    );
  };

  if (plan.popular) {
    return (
      <div
        className="pricing-card float-card float-card--interactive relative overflow-hidden p-7 md:p-8 flex flex-col"
        style={{ background: "linear-gradient(150deg, #b492ff 0%, #7a40ed 100%)" }}
      >
        <span className="self-start inline-flex rounded-full bg-foreground text-background text-xs font-semibold uppercase tracking-[0.12em] px-3 py-1 mb-4">
          Popular
        </span>

        <h3 className="text-xl font-bold tracking-[-0.02em] text-white mb-4">{plan.name}</h3>
        <div className="flex items-baseline gap-1.5 mb-1">
          <span className="text-xs font-medium text-white/70">from</span>
          <span className="font-display text-4xl font-bold tracking-[-0.02em] text-white">{plan.price}</span>
        </div>
        <p className="text-sm text-white/80 mb-7">{plan.timeline}</p>

        <ul className="space-y-3 mb-8 flex-1">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm text-white/90">
              <span className="flex-none mt-0.5 w-5 h-5 rounded-full bg-white/20 text-white flex items-center justify-center">
                <CheckIcon className="w-3 h-3" />
              </span>
              {f}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleClick}
          className="w-full h-12 rounded-full bg-white text-foreground text-base font-semibold hover:-translate-y-0.5 transition-transform cursor-pointer"
        >
          Start for {plan.price}
        </button>
      </div>
    );
  }

  return (
    <div className="pricing-card float-card float-card--interactive p-7 md:p-8 flex flex-col">
      <h3 className="text-xl font-bold tracking-[-0.02em] mb-4">{plan.name}</h3>
      <div className="flex items-baseline gap-1.5 mb-1">
        <span className="text-xs font-medium text-muted">from</span>
        <span className="font-display text-4xl font-bold tracking-[-0.02em] text-foreground">{plan.price}</span>
      </div>
      <p className="text-sm text-muted mb-7">{plan.timeline}</p>

      <ul className="space-y-3 mb-8 flex-1">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-foreground/80">
            <span className="flex-none mt-0.5 w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center">
              <CheckIcon className="w-3 h-3" />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={handleClick}
        className="btn-ink w-full h-12 rounded-full text-base cursor-pointer"
      >
        Start for {plan.price}
      </button>
    </div>
  );
}

export default function Pricing() {
  const onReveal = useCallback((el: HTMLElement) => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      el.querySelectorAll(".pricing-head"),
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".pricing-card"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out", delay: 0.15 }
    );
  }, []);

  const ref = useReveal(onReveal, 0.08);

  return (
    <section ref={ref} id="pricing" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mb-14">
          <div className="pricing-head mb-5">
            <span className="kicker">Pricing</span>
          </div>
          <h2 className="pricing-head text-4xl md:text-5xl font-bold tracking-[-0.02em] leading-[1.05] mb-4 text-balance">
            Simple, fixed pricing
          </h2>
          <p className="pricing-head text-lg text-muted leading-relaxed">
            No hidden fees. No surprises. Numbers below are starting points — send a short brief and we reply within 24 hours with a fixed scope and price.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>

        <p className="pricing-head text-sm text-muted mt-10 max-w-2xl leading-relaxed">
          Each tier lists its revision rounds; anything extra is quoted separately. Need UI/UX or a turnkey scope? We quote design and build together.{" "}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } }))}
            className="text-accent font-semibold hover:underline cursor-pointer"
          >
            Get in touch for a custom quote.
          </button>
        </p>
      </div>
    </section>
  );
}
