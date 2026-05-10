"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import MagneticButton from "./MagneticButton";

const INITIAL_VISIBLE = 4;

type PortfolioProject = {
  title: string;
  tags: string[];
  description: string;
  highlights: string[];
  image: string;
  url?: string;
  badge?: string;
  /** When set with `url`, card uses split layout so case study link is not nested inside external link */
  caseStudyHref?: string;
};

const portfolioProjects: PortfolioProject[] = [
  {
    title: "SOAX",
    tags: ["Next.js", "Storyblok"],
    description:
      "Full migration from HubSpot to Next.js + Storyblok with scalable content architecture and interactive tools.",
    highlights: ["3× faster loads", "+42% organic (3 mo.)", "LCP under 2s (documented)"],
    image: "/portfolio/soax-v2.webp",
    url: "https://soax.com/",
    caseStudyHref: "/blog/soax-case-study",
    badge: "3× faster after migration",
  },
  {
    title: "Revol",
    tags: ["Next.js", "React"],
    description:
      "Conversion-focused landing page with bold visual direction, reusable sections, and a clean React component structure.",
    highlights: ["Fast launch", "Reusable sections", "Conversion-focused UX"],
    image: "/portfolio/revol-v1.webp",
    url: "https://yur4ik1.github.io/html/Revol/index.html",
  },
  {
    title: "God of Prompt",
    tags: ["React", "Next.js"],
    description:
      "React / Next.js marketing site with modular sections, fast performance, and polished interactions for product storytelling.",
    highlights: ["Built in weeks", "Component-driven pages", "Optimized for growth"],
    image: "/portfolio/gop-1.webp",
    url: "https://www.godofprompt.ai/",
  },
  {
    title: "Prompt Copilot",
    tags: ["React", "Chrome extension"],
    description:
      "AI Chrome extension + React dashboard with authentication, billing flow, and modular architecture across multiple platforms.",
    highlights: ["Multi-platform logic", "Billing integration", "Long-term maintainable code"],
    image: "/portfolio/pcp-v1.webp",
  },
  {
    title: "Ninjable",
    tags: ["HubSpot", "Custom Modules"],
    description:
      "HubSpot-powered marketing site for a gamified HR platform - custom theme, reusable modules, and CMS-driven content for easy team management.",
    highlights: ["Custom HubSpot theme", "Reusable modules", "CMS-driven content"],
    image: "/portfolio/ninjable-v1.webp",
    url: "https://ninjable.io/",
  },
  {
    title: "TIA",
    tags: ["HubSpot", "Custom Theme"],
    description:
      "Creative agency site built on HubSpot CMS with a fully custom theme, expressive visuals, playful interactions, and easy content editing for the team.",
    highlights: ["Custom HubSpot theme", "Interactive modules", "Easy content editing"],
    image: "/portfolio/tia-v1.webp",
    url: "https://tia.gr/",
  },
];

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const prevCountRef = useRef(INITIAL_VISIBLE);

  const visibleProjects = showAll ? portfolioProjects : portfolioProjects.slice(0, INITIAL_VISIBLE);
  const hasMore = portfolioProjects.length > INITIAL_VISIBLE;

  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".projects-label, .projects-heading, .projects-sub"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".project-card"),
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "power3.out", delay: 0.15 }
    );
  }, []);

  const ref = useReveal(onReveal, 0.06);

  useLayoutEffect(() => {
    if (!showAll || !gridRef.current) return;
    const added = portfolioProjects.length - prevCountRef.current;
    if (added <= 0) return;

    const cards = gridRef.current.querySelectorAll(".project-card--reveal");
    if (!cards.length) return;

    gsap.set(cards, { opacity: 0, y: 48 });
    gsap.to(cards, {
      y: 0,
      opacity: 1,
      duration: 0.65,
      stagger: 0.12,
      ease: "power3.out",
      clearProps: "transform",
    });
    prevCountRef.current = portfolioProjects.length;
  }, [showAll]);

  const cardContent = (project: PortfolioProject, index: number) => {
    const isReveal = showAll && index >= INITIAL_VISIBLE;
    const baseCls = `project-card group ${isReveal ? "project-card--reveal" : ""}`;

    const imageBlock = (
      <div className="rounded-2xl overflow-hidden bg-card border border-border/40 mb-5 relative">
        <Image
          src={project.image}
          alt={`${project.title} - project preview`}
          width={800}
          height={600}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          loading={index < 2 ? "eager" : "lazy"}
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {project.badge && (
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold">
            {project.badge}
          </span>
        )}
        {project.url && (
          <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-card/95 backdrop-blur-sm border border-border/50 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
            <svg className="w-4 h-4 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h10v10M7 17L17 7" />
            </svg>
          </div>
        )}
      </div>
    );

    const textBlock = (
      <div className="space-y-2.5">
        <div className="flex items-center gap-3 flex-wrap">
          <h3 className="text-lg font-bold tracking-tight">{project.title}</h3>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex px-2.5 py-0.5 rounded-full bg-foreground/[0.06] text-foreground/50 text-[11px] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <p className="text-sm text-muted leading-relaxed text-pretty">{project.description}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
          {project.highlights.map((item) => (
            <span key={item} className="text-xs text-foreground/40 flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-accent/60" />
              {item}
            </span>
          ))}
        </div>
      </div>
    );

    const splitCaseAndLive = Boolean(project.url && project.caseStudyHref);

    if (splitCaseAndLive && project.url && project.caseStudyHref) {
      return (
        <div key={project.title} className={`${baseCls} block`}>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="block">
            {imageBlock}
          </a>
          {textBlock}
          <div className="flex flex-wrap gap-x-5 gap-y-2 pt-3">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:gap-2 transition-all"
            >
              View live site
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
              </svg>
            </a>
            <Link
              href={project.caseStudyHref}
              className="inline-flex items-center gap-1 text-sm font-medium text-foreground/60 hover:text-accent transition-colors"
              onClick={() => trackEvent("click_project_case_study", { project: project.title })}
            >
              Read case study
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      );
    }

    const inner = (
      <>
        {imageBlock}
        {textBlock}
        {project.url && !splitCaseAndLive && (
          <span className="inline-flex items-center gap-1 text-sm font-medium text-accent pt-1 group-hover:gap-2 transition-all">
            View live site
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
            </svg>
          </span>
        )}
      </>
    );

    if (project.url) {
      return (
        <a key={project.title} href={project.url} target="_blank" rel="noopener noreferrer" className={`${baseCls} block cursor-pointer`}>
          {inner}
        </a>
      );
    }
    return (
      <div key={project.title} className={`${baseCls} cursor-default`}>
        {inner}
      </div>
    );
  };

  return (
    <section ref={ref} id="work" className="py-24 md:py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 max-w-2xl">
          <p className="projects-label inline-flex items-center gap-2 text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            <span className="w-5 h-px bg-accent" />
            Selected work
          </p>
          <h2 className="projects-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-4 text-balance">
            Real launches, not mockups
          </h2>
          <p className="projects-sub text-muted text-lg text-pretty">
            Six shipped products below. SOAX has a full public write-up with Lighthouse-style outcomes; we can share performance notes on the rest when you ask.
          </p>
        </div>

        <div ref={gridRef} className="grid sm:grid-cols-2 gap-x-5 gap-y-10 md:gap-x-6 md:gap-y-12">
          {visibleProjects.map((project, index) => cardContent(project, index))}
        </div>

        {hasMore && !showAll && (
          <div className="flex justify-center mt-12">
            <button
              type="button"
              onClick={() => { trackEvent("click_show_more_work"); setShowAll(true); }}
              className="inline-flex items-center gap-2 h-12 px-8 rounded-full border-2 border-foreground/15 bg-card text-sm font-semibold text-foreground hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300 active:scale-[0.98]"
            >
              Show more work
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}

        <div className="mt-16 text-center">
          <p className="text-lg text-muted mb-5">Like what you see?</p>
          <MagneticButton>
            <button
              onClick={() => { trackEvent("click_start_project", { section: "after_projects" }); window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } })); }}
              className="inline-flex items-center gap-2 h-12 px-8 text-base font-semibold rounded-full btn--gold transition-all active:scale-[0.97] cursor-pointer"
            >
              Let&apos;s build yours
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" /></svg>
            </button>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
