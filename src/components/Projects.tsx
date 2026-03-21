"use client";

import Image from "next/image";
import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";

const projects = [
  {
    title: "SOAX",
    category: "React",
    description: "Full migration from HubSpot to Next.js 15 + Storyblok for a proxy service provider. Interactive tools, dynamic sitemap, and 3x faster load times.",
    image: "/soax-v1.png",
    url: "https://soax.com/",
    featured: true,
  },
  {
    title: "God of Prompt",
    category: "Webflow",
    description: "High-converting marketing website with complex CMS structure, custom interactions, and scroll-driven animations. Built to sell digital AI products at scale.",
    image: "/gop-1.png",
    url: "https://www.godofprompt.ai/",
  },
  {
    title: "Prompt Copilot",
    category: "React",
    description: "AI-powered Chrome extension with a full React dashboard — OAuth, Stripe billing, and multi-platform prompt enhancement for ChatGPT, Gemini & Perplexity.",
    image: "/pcp-v1.png",
    url: "https://promptcopilot.io/",
  },
];

export default function Projects() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(el.querySelectorAll(".projects-label, .projects-heading, .projects-sub"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" });
    gsap.fromTo(el.querySelectorAll(".project-card"), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: "power3.out", delay: 0.15 });
  }, []);

  const ref = useReveal(onReveal, 0.06);

  return (
    <section ref={ref} id="work" className="py-24 md:py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 max-w-2xl">
          <p className="projects-label text-sm font-semibold text-accent uppercase tracking-wider mb-3">Selected work</p>
          <h2 className="projects-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-4 text-balance">
            Projects we&apos;re proud of
          </h2>
          <p className="projects-sub text-muted text-lg text-pretty">
            A selection of Webflow and React projects delivered for clients across different industries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <a 
              key={project.title} 
              href={project.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`project-card group block cursor-pointer ${project.featured ? "md:col-span-2" : ""}`}
            >
              <div className={`rounded-2xl overflow-hidden bg-card border border-border ${project.featured ? "aspect-[2.2/1]" : "aspect-[4/3]"} mb-4 group-hover:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.08)] transition-all duration-500 relative`}>
                <Image 
                  src={project.image} 
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:-translate-y-1">
                  <svg className="w-4 h-4 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h10v10M7 17L17 7" />
                  </svg>
                </div>
              </div>
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold mb-2">{project.category}</span>
                <h3 className="text-lg font-semibold mb-1">{project.title}</h3>
                <p className="text-sm text-muted">{project.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
