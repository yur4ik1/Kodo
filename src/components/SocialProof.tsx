"use client";

import { useCallback } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import { prefersReducedMotion } from "@/lib/motion";

const testimonials = [
  {
    quote: "Exceptional quality and speed. The team delivered a complex project ahead of schedule and the end result exceeded all expectations. Highly recommend for any serious web project.",
    name: "Robert Youssef",
    role: "Founder & CEO, Digital Ventures",
    initials: "RY",
  },
  {
    quote: "One of the most skilled and reliable developers I’ve worked with. He never once said something wasn’t possible without fully exploring all options.",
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
    quote: "Clean code, fast communication, and zero headaches. This is exactly how working with a dev agency should feel. We’ve been on a retainer for 6 months now.",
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

function QuoteMark() {
  return (
    <svg className="w-8 h-8 text-accent/25" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
    </svg>
  );
}

function ExternalArrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

export default function SocialProof() {
  const onReveal = useCallback((el: HTMLElement) => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      el.querySelectorAll(".sp-head"),
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".sp-card"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out", delay: 0.15 }
    );
    gsap.fromTo(
      el.querySelectorAll(".sp-stat"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out", delay: 0.3 }
    );
  }, []);

  const ref = useReveal(onReveal, 0.08);

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl mb-14">
          <div className="sp-head mb-5">
            <span className="kicker">Proof</span>
          </div>
          <h2 className="sp-head text-4xl md:text-5xl font-bold tracking-[-0.02em] leading-[1.05] mb-4 text-balance">
            Proof you can verify
          </h2>
          <p className="sp-head text-lg text-muted leading-relaxed mb-8">
            Real client feedback and documented numbers — with public links you can check yourself, not a generic testimonial wall.
          </p>

          <nav
            className="sp-head flex flex-wrap items-center gap-2.5"
            aria-label="Trust and proof"
          >
            {trustLinks.map((item, idx) => {
              const active = idx === 0;
              const base =
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors";
              const look = active
                ? "bg-accent text-white hover:bg-accent/90"
                : "border border-border bg-card/50 text-foreground/70 hover:bg-card hover:text-accent";
              return item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${base} ${look}`}
                >
                  {item.label}
                  <ExternalArrow className="w-3.5 h-3.5 opacity-70" />
                </a>
              ) : (
                <Link key={item.href} href={item.href} className={`${base} ${look}`}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <p className="sp-head mt-4 text-sm text-muted max-w-md leading-relaxed">
            Founder LinkedIn is public; SOAX metrics come from our published case study — not a generic testimonial wall.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mb-14">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="sp-card float-card float-card--interactive p-7 md:p-8 flex flex-col"
            >
              <QuoteMark />
              <blockquote className="mt-5 mb-7 text-base md:text-lg font-medium leading-relaxed text-foreground text-pretty flex-1">
                {t.quote}
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-accent/10 text-accent flex items-center justify-center font-bold text-sm">
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {stats.map((stat) => (
            <div key={stat.label} className="sp-stat float-card p-7 text-center sm:text-left">
              <p className="font-display text-4xl md:text-5xl font-bold tracking-[-0.02em] text-accent mb-2">
                {stat.value}
              </p>
              <p className="text-sm text-muted leading-relaxed">{stat.label}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-sm text-muted max-w-lg leading-relaxed">
          Quotes reflect feedback from real client work. Outcomes depend on scope, timeline, and market — we&apos;ll
          always be upfront about what&apos;s realistic.
        </p>
      </div>
    </section>
  );
}
