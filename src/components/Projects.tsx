"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { trackEvent } from "@/lib/analytics";
import { prefersReducedMotion } from "@/lib/motion";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

type PortfolioProject = {
  title: string;
  tags: string[];
  description: string;
  highlights: string[];
  image: string;
  url?: string;
  badge?: string;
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
    badge: "3× faster",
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
    url: "https://prompt-copilot.ai/",
  },
  {
    title: "Ninjable",
    tags: ["HubSpot", "Custom Modules"],
    description:
      "HubSpot-powered marketing site for a gamified HR platform — custom theme, reusable modules, and CMS-driven content.",
    highlights: ["Custom HubSpot theme", "Reusable modules", "CMS-driven content"],
    image: "/portfolio/ninjable-v1.webp",
    url: "https://ninjable.io/",
  },
  {
    title: "TIA",
    tags: ["HubSpot", "Custom Theme"],
    description:
      "Creative agency site on HubSpot CMS with a fully custom theme, expressive visuals, playful interactions, and easy editing.",
    highlights: ["Custom HubSpot theme", "Interactive modules", "Easy content editing"],
    image: "/portfolio/tia-v1.webp",
    url: "https://tia.gr/",
  },
];

const ArrowRight = ({ className = "" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
  </svg>
);

function ProjectCard({ p }: { p: PortfolioProject }) {
  const cls = "project-card motion-tile group shrink-0 w-[290px] sm:w-[430px] lg:w-[480px] flex flex-col";

  const inner = (
    <>
      <div className="p-4 md:p-5">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-surface">
          <Image
            src={p.image}
            alt={`${p.title} — project preview`}
            fill
            sizes="480px"
            draggable={false}
            className="object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
          />
          {p.badge && (
            <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-white">
              {p.badge}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3.5 px-5 pb-5 md:px-6 md:pb-6">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-foreground text-base font-bold text-background font-display">
          {p.title.charAt(0)}
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold tracking-[-0.01em]">{p.title}</h3>
          <p className="truncate text-sm text-muted">{p.tags.join(" · ")}</p>
        </div>
        <ArrowRight className="ml-auto h-5 w-5 shrink-0 text-muted transition-transform group-hover:translate-x-1" />
      </div>
    </>
  );

  if (p.caseStudyHref) {
    return (
      <Link href={p.caseStudyHref} onClick={() => trackEvent("click_project_case_study", { project: p.title })} className={cls}>
        {inner}
      </Link>
    );
  }
  if (p.url) {
    return (
      <a href={p.url} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return <div className={`${cls} cursor-default`}>{inner}</div>;
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  /* Desktop: pin a full-viewport block; the header sits at the top and the card
     row is vertically centered below it, scrolling horizontally with the page.
     Mobile / reduced-motion: native horizontal swipe, no pin. */
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    if (prefersReducedMotion()) return;

    const section = sectionRef.current;
    const pin = pinRef.current;
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!section || !pin || !scroller || !track) return;

    scroller.style.overflow = "visible";

    const ctx = gsap.context(() => {
      const getScroll = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => "+=" + getScroll(),
        pin: pin,
        anticipatePin: 1,
        scrub: 1,
        invalidateOnRefresh: true,
        animation: gsap.to(track, { x: () => -getScroll(), ease: "none" }),
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      scroller.style.overflow = "";
    };
  }, []);

  return (
    <section ref={sectionRef} id="work" className="relative py-24 md:py-0">
      <div ref={pinRef} className="md:flex md:h-screen md:flex-col md:overflow-hidden">
        <div className="shrink-0 md:pt-28">
          <div className="mx-auto mb-8 flex w-full max-w-6xl flex-col gap-5 px-6 md:mb-0 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <div className="mb-5">
                <span className="kicker">Selected work</span>
              </div>
              <h2 className="mb-4 text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-balance md:text-5xl">
                Real launches, not mockups
              </h2>
              <p className="text-lg leading-relaxed text-muted text-pretty">
                Shipped products, not slides — SOAX has a full public write-up. Keep scrolling to slide through the rest.
              </p>
            </div>
            <MagneticButton>
              <button
                onClick={() => {
                  trackEvent("click_start_project", { section: "after_projects" });
                  window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } }));
                }}
                className="btn-violet inline-flex h-12 shrink-0 items-center gap-2 px-7 text-base cursor-pointer"
              >
                Let&apos;s build yours
                <ArrowRight className="h-4 w-4" />
              </button>
            </MagneticButton>
          </div>
        </div>

        <div className="md:flex md:min-h-0 md:flex-1 md:items-center">
          <div
            ref={scrollerRef}
            className="w-full overflow-x-auto py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div
              ref={trackRef}
              className="flex w-max gap-5 pr-6 pl-6 md:gap-6 md:pl-[max(1.5rem,calc((100vw-72rem)/2))] md:pr-[10vw]"
            >
              {portfolioProjects.map((p) => (
                <ProjectCard key={p.title} p={p} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
