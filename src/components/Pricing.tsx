"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import MagneticButton from "./MagneticButton";

const plans = [
  {
    name: "Webflow Site",
    price: "$1,200",
    period: "from",
    description: "For businesses that need a fast, beautiful Webflow site from an existing Figma design.",
    features: [
      "Figma → Webflow, pixel-perfect",
      "Mobile responsive",
      "CMS setup",
      "Basic interactions & animations",
      "2 rounds of revisions",
      "Delivered in 7–14 days",
    ],
    featured: false,
  },
  {
    name: "React App",
    price: "$3,000",
    period: "from",
    description: "For startups and teams that need a custom web app, SaaS interface or internal tool built in React.",
    features: [
      "Custom React application",
      "TypeScript + clean architecture",
      "Supabase / REST API integration",
      "Auth, dashboard, core features",
      "2 rounds of revisions",
      "Delivered in 3–5 weeks",
    ],
    featured: true,
  },
  {
    name: "Monthly Retainer",
    price: "$400",
    period: "/mo",
    description: "Ongoing development support for your site or app. Updates, fixes and new features on demand.",
    features: [
      "Up to 10 hrs of work/month",
      "Priority response within 24h",
      "Webflow or React — your choice",
      "Monthly summary report",
      "Cancel anytime",
    ],
    featured: false,
  },
];

export default function Pricing() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(el.querySelectorAll(".pricing-label, .pricing-heading, .pricing-sub"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" });
    gsap.fromTo(el.querySelectorAll(".pricing-card"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: "power3.out", delay: 0.15 });
  }, []);

  const ref = useReveal(onReveal, 0.06);

  return (
    <section ref={ref} id="pricing" className="py-24 md:py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <p className="pricing-label text-sm font-semibold text-accent uppercase tracking-wider mb-3">Pricing</p>
          <h2 className="pricing-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-4 text-balance">
            Transparent pricing, no surprises
          </h2>
          <p className="pricing-sub text-muted max-w-lg mx-auto text-pretty text-lg">
            All prices are starting points. Final quote depends on scope — we&apos;ll tell you exactly what it costs before we start.
          </p>
        </div>

            <div className="grid gap-4 md:grid-cols-3 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card rounded-2xl p-7 md:p-8 border transition-all duration-700 ${
                plan.featured
                  ? "bg-foreground text-white border-foreground shadow-[0_24px_64px_-16px_rgba(0,0,0,0.25)] md:scale-[1.03]"
                  : "bg-card border-border hover:border-foreground/15 hover:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.08)]"
              }`}
            >
              <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl md:text-4xl font-extrabold tracking-[-0.03em]" style={{ fontFamily: 'var(--font-bricolage), system-ui, sans-serif' }}>
                  {plan.price}
                </span>
                <span className={`text-sm ${plan.featured ? "text-white/60" : "text-muted"}`}>{plan.period}</span>
              </div>
              <p className={`text-sm mb-6 leading-relaxed ${plan.featured ? "text-white/70" : "text-muted"}`}>{plan.description}</p>

              <ul className="space-y-3.5 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <svg className={`w-4 h-4 mt-0.5 flex-none ${plan.featured ? "text-white/50" : "text-accent"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20 6L9 17l-5-5" />
                    </svg>
                    <span className={plan.featured ? "text-white/80" : "text-muted"}>{f}</span>
                  </li>
                ))}
              </ul>

              <MagneticButton strength={0.2}>
                <button
                  onClick={() => window.dispatchEvent(new Event("openContactModal"))}
                  className={`flex items-center justify-center gap-2 w-full h-11 rounded-full text-sm font-semibold transition-all hover:opacity-90 active:scale-[0.97] cursor-pointer ${
                    plan.featured
                      ? "bg-white text-foreground"
                      : "bg-foreground text-white"
                  }`}
                >
                  Get started
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                  </svg>
                </button>
              </MagneticButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
