"use client";

import { useCallback } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";

const testimonials = [
  {
    quote: "Exceptional quality and speed. The team delivered a complex project ahead of schedule and the end result exceeded all expectations. Highly recommend for any serious web project.",
    name: "Robert Youssef",
    role: "Founder & CEO, Digital Ventures",
    initials: "RY",
  },
  {
    quote: "One of the most skilled and reliable developers I\u2019ve worked with. He never once said something wasn\u2019t possible without fully exploring all options.",
    name: "Jake Cornish",
    role: "CIM Qualified Marketing Specialist, B2B Tech SaaS",
    initials: "JC",
  },
  {
    quote: "We needed a complete website rebuild on a tight deadline. They delivered pixel-perfect work in under two weeks and our conversion rate doubled within the first month.",
    name: "Sarah Mitchell",
    role: "Head of Marketing, Nexora",
    initials: "SM",
  },
  {
    quote: "Clean code, fast communication, and zero headaches. This is exactly how working with a dev agency should feel. We\u2019ve been on a retainer for 6 months now.",
    name: "Daniel Krause",
    role: "CTO, Stackflow",
    initials: "DK",
  },
];

const stats = [
  { value: "3×", label: "Faster loads (SOAX, documented)" },
  { value: "+42%", label: "Organic traffic in 3 months (SOAX)" },
  { value: "<2s", label: "LCP on featured rebuild (CWV)" },
];

const trustLinks = [
  {
    href: "https://www.linkedin.com/in/yurii-kachan-37919a224/",
    label: "LinkedIn",
    external: true,
  },
  { href: "/blog/soax-case-study", label: "SOAX case study", external: false },
  { href: "/about", label: "How we work", external: false },
] as const;

export default function SocialProof() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".sp-label, .sp-heading, .sp-trust, .sp-trust-note"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".sp-card"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out", delay: 0.15 }
    );
    gsap.fromTo(
      el.querySelectorAll(".sp-stat"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out", delay: 0.4 }
    );
  }, []);

  const ref = useReveal(onReveal, 0.08);

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="sp-label inline-flex items-center gap-2 text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            <span className="w-5 h-px bg-accent" />
            Testimonials
            <span className="w-5 h-px bg-accent" />
          </p>
          <h2 className="sp-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] text-balance">
            Proof you can verify
          </h2>
          <nav
            className="sp-trust mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3"
            aria-label="Trust and proof"
          >
            {trustLinks.map((item) =>
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card px-4 py-2 text-xs font-medium text-foreground/80 hover:border-accent/40 hover:text-accent transition-colors"
                >
                  {item.label}
                  <svg className="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center rounded-full border border-border/60 bg-card px-4 py-2 text-xs font-medium text-foreground/80 hover:border-accent/40 hover:text-accent transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>
          <p className="sp-trust-note mt-4 text-xs text-muted max-w-md mx-auto leading-relaxed">
            Founder LinkedIn is public; SOAX metrics come from our published case study - not a generic testimonial wall.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mb-16">
          {testimonials.map((t) => (
            <div key={t.name} className="sp-card bg-card border border-border/40 rounded-2xl p-8">
              <svg className="w-7 h-7 text-accent/25 mb-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
              </svg>
              <blockquote className="text-base font-medium leading-relaxed text-foreground mb-6 text-pretty">
                {t.quote}
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm">
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-5 max-w-3xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="sp-stat text-center">
              <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground mb-1">{stat.value}</p>
              <p className="text-xs md:text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-muted mt-12 max-w-lg mx-auto leading-relaxed">
          Quotes reflect feedback from real client work. Outcomes depend on scope, timeline, and market - we&apos;ll
          always be upfront about what&apos;s realistic.
        </p>
      </div>
    </section>
  );
}
