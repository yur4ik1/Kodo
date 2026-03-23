"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";

const services = [
  {
    label: "For fast launch",
    title: "Webflow Websites",
    description: "Launch your marketing site in weeks - not months.",
    tags: ["Fast and responsive", "Easy to manage", "Built for conversions"],
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25a2.25 2.25 0 01-2.25-2.25v-2.25z" />
      </svg>
    ),
  },
  {
    label: "For scale",
    title: "Custom React Apps",
    description: "When your product needs more than a simple website.",
    tags: ["Scalable architecture", "Integrations and logic", "Built for long-term growth"],
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
  },
  {
    label: "Ongoing support",
    title: "Maintenance & Retainer",
    description: "We keep your product running - so you don't worry about it.",
    tags: ["Updates and improvements", "Performance optimization", "Long-term support"],
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.384-3.065A2.15 2.15 0 015 10.172V6.75a2.25 2.25 0 012.25-2.25h9.5A2.25 2.25 0 0119 6.75v3.422c0 .788-.432 1.513-1.036 1.933l-5.384 3.065a1.25 1.25 0 01-1.16 0z" />
      </svg>
    ),
  },
];

export default function Services() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(el.querySelectorAll(".service-label, .service-heading"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" });
    gsap.fromTo(el.querySelectorAll(".service-card"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: "power3.out", delay: 0.15 });
  }, []);

  const ref = useReveal(onReveal, 0.08);

  return (
    <section ref={ref} id="services" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <p className="service-label text-sm font-semibold text-accent uppercase tracking-wider mb-3">What we do</p>
          <h2 className="service-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-4 text-balance">
            Built for launch, built for scale
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="service-card group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 cursor-default">
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-5 text-gray-600 group-hover:bg-black group-hover:text-white transition-all duration-300">
                {s.icon}
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">{s.label}</p>
              <h3 className="text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-sm text-muted mb-6 text-pretty leading-relaxed">{s.description}</p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
