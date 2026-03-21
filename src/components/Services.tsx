"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";

const services = [
  {
    title: "Webflow Development",
    description: "You've got the design. We'll build it in Webflow — pixel-perfect, responsive, and easy for your team to manage without touching code. Fast turnaround, clean structure, no shortcuts.",
    tags: ["Figma → Webflow", "CMS setup", "Interactions", "SEO-ready"],
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25a2.25 2.25 0 01-2.25-2.25v-2.25z" />
      </svg>
    ),
  },
  {
    title: "React Web Apps",
    description: "Need something more custom than a website? We build React web applications — dashboards, SaaS interfaces, internal tools. Clean code, scalable architecture, ready to grow with your product.",
    tags: ["React", "TypeScript", "Supabase", "Custom UI"],
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
  },
  {
    title: "Maintenance & Retainer",
    description: "Already have a site or app? We can be your go-to dev team on a monthly basis — updates, new features, fixes, performance improvements. No hiring, no onboarding, just done.",
    tags: ["Monthly plans", "Priority support", "Cancel anytime"],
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
            Three ways we help you ship faster
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) => (
            <div key={s.title} className="service-card group bg-card rounded-2xl p-7 border border-border hover:border-foreground/15 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.08)] cursor-default">
              <div className="w-10 h-10 rounded-xl bg-foreground/5 flex items-center justify-center mb-5 text-foreground/70 group-hover:bg-accent/10 group-hover:text-accent transition-colors duration-300">
                {s.icon}
              </div>
              <h3 className="text-lg font-semibold mb-3">{s.title}</h3>
              <p className="text-sm text-muted mb-6 text-pretty leading-relaxed">{s.description}</p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-surface text-xs font-medium text-muted">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
