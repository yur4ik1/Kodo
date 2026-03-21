"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";

const projects = [
  {
    title: "SOAX",
    category: "Marketing Site",
    description: "Migration from HubSpot to Next.js + Storyblok. Improved load times by 3x and conversion rates by 40%.",
    gradient: "from-violet-500/10 via-background to-accent/5",
    featured: true,
  },
  {
    title: "Natural Links",
    category: "Web Application",
    description: "B2B marketplace connecting publishers and advertisers with real-time analytics dashboard.",
    gradient: "from-blue-500/10 via-background to-accent/5",
  },
  {
    title: "God of Prompt",
    category: "Webflow Site",
    description: "High-converting marketing website with complex CMS and scroll-based animations.",
    gradient: "from-orange-500/10 via-background to-accent/5",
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
            <div key={project.title} className={`project-card group cursor-pointer ${project.featured ? "md:col-span-2" : ""}`}>
              <div className={`rounded-2xl overflow-hidden bg-card border border-border ${project.featured ? "aspect-[2.2/1]" : "aspect-[4/3]"} mb-4 group-hover:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.08)] transition-all duration-500 relative`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} group-hover:to-accent/10 transition-colors duration-500`} />
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-foreground/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:-translate-y-1">
                  <svg className="w-4 h-4 text-foreground/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h10v10M7 17L17 7" />
                  </svg>
                </div>
              </div>
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold mb-2">{project.category}</span>
                <h3 className="text-lg font-semibold mb-1">{project.title}</h3>
                <p className="text-sm text-muted">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
