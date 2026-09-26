import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import BrowserBar from "./BrowserBar";
import Icon from "./Icon";
import ModalButton from "./ModalButton";
import SectionHead from "./SectionHead";

type Stat = { value: ReactNode; label: string };

const statValue = "text-[clamp(38px,4.4vw,56px)] leading-none font-semibold tracking-[-0.05em] text-white tabular-nums";

function Stats({ items }: { items: Stat[] }) {
  return (
    <div className="mt-7 flex flex-wrap gap-x-[clamp(28px,4vw,48px)] gap-y-5">
      {items.map((s) => (
        <div key={s.label}>
          <p className={statValue}>{s.value}</p>
          <p className="mt-2 text-[13px] text-[rgba(255,236,226,.84)]">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

/* Large screenshot beside a case study; drifts with scroll (data-parallax) */
function CaseShot({ href, domain, src }: { href: string; domain: string; src: string }) {
  return (
    <div className="min-w-0 flex-[1.25_1_380px]">
      <div data-parallax className="will-change-transform">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="block overflow-hidden rounded-[22px] border border-haze/12 bg-canvas shadow-[0_40px_80px_-40px_rgba(0,0,0,.85)]"
        >
          <BrowserBar label={domain} size="lg" external />
          <div className="relative aspect-[16/11] overflow-hidden">
            <Image
              src={src}
              alt=""
              fill
              sizes="(max-width: 860px) 92vw, 600px"
              className="object-cover object-top transition-transform duration-[900ms] ease-out-soft hover:scale-[1.03]"
            />
          </div>
        </a>
      </div>
    </div>
  );
}

const badge = "inline-flex min-h-[30px] items-center rounded-full px-3 py-1 text-[13px]";
const primaryAction = "k-btn k-btn-cream h-[50px] px-[22px] text-[15px]";
const secondaryAction = "k-btn k-btn-outline h-[50px] px-5 text-[15px]";

const PROJECTS = [
  {
    title: "God of Prompt",
    tags: "React · Next.js",
    domain: "godofprompt.ai",
    url: "https://www.godofprompt.ai/",
    img: "/portfolio/gop.webp",
    desc: "React / Next.js marketing site with modular sections, fast performance and polished interactions for product storytelling.",
    hl: ["Built in weeks", "Component-driven pages", "Optimized for growth"],
  },
  {
    title: "Prompt Copilot",
    tags: "React · Chrome extension",
    domain: "prompt-copilot.ai",
    url: "https://prompt-copilot.ai/",
    img: "/portfolio/pcp.webp",
    desc: "AI Chrome extension and React dashboard with authentication, billing flow and a modular architecture across multiple platforms.",
    hl: ["Multi-platform logic", "Billing integration", "Maintainable code"],
  },
  {
    title: "Ninjable",
    tags: "HubSpot · Custom modules",
    domain: "ninjable.io",
    url: "https://ninjable.io/",
    img: "/portfolio/ninjable.webp",
    desc: "HubSpot-powered marketing site for a gamified HR platform: custom theme, reusable modules and CMS-driven content.",
    hl: ["Custom HubSpot theme", "Reusable modules", "CMS-driven content"],
  },
  {
    title: "TIA",
    tags: "HubSpot · Custom theme",
    domain: "tia.gr",
    url: "https://tia.gr/",
    img: "/portfolio/tia.webp",
    desc: "Creative agency site on HubSpot CMS with a fully custom theme, expressive visuals, playful interactions and easy editing.",
    hl: ["Custom HubSpot theme", "Interactive modules", "Easy content editing"],
  },
  {
    title: "Revol",
    tags: "Next.js · React",
    domain: "Live demo",
    url: "https://yur4ik1.github.io/html/Revol/index.html",
    img: "/portfolio/revol.webp",
    desc: "Conversion-focused landing page with a bold visual direction, reusable sections and a clean React component structure.",
    hl: ["Fast launch", "Reusable sections", "Conversion-focused UX"],
  },
];

export default function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-[1200px] scroll-mt-[84px] px-[clamp(16px,4vw,40px)] pt-[clamp(96px,12vw,160px)]"
    >
      <SectionHead
        id="work-title"
        eyebrow="Selected work"
        title="Real launches, not mockups"
        lead="Shipped products, not slides. Real numbers from real launches."
        leadClassName="max-w-[36rem]"
      />

      <article
        id="case-simplynode"
        aria-labelledby="sn-title"
        data-spot
        data-reveal="0"
        className="k-card-ember relative scroll-mt-[84px] overflow-hidden rounded-[clamp(26px,3vw,36px)] border-[rgba(255,190,150,.28)] p-[clamp(20px,3.4vw,48px)] shadow-[0_40px_80px_-44px_rgba(255,106,43,.6)]"
      >
        <div className="flex flex-wrap items-center gap-[clamp(28px,4vw,56px)]">
          <div className="min-w-0 flex-[1_1_320px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className={`${badge} bg-[rgba(20,10,6,.3)] font-medium text-[#ffe9dc]`}>Featured case study</span>
              <span className={`${badge} bg-sun font-semibold text-ink`}>Webflow → Next.js + Storyblok</span>
            </div>
            <h3 id="sn-title" className="mt-[22px] text-[clamp(34px,4.6vw,58px)] leading-none font-semibold tracking-[-0.042em] text-white">
              SimplyNode
            </h3>
            <p className="mt-3 text-[clamp(19px,1.9vw,24px)] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-white">
              A large-scale Webflow to Storyblok migration, rebuilt from scratch
            </p>
            <p className="mt-3.5 max-w-[34rem] text-[clamp(15px,1.3vw,17px)] leading-[1.6] text-pretty text-[rgba(255,241,232,.88)]">
              A proxy provider’s site with hundreds of pages, moved off Webflow onto Next.js and Storyblok together with a
              full redesign. Designed and built from zero, content migrated by script, every URL kept.
            </p>
            <Stats
              items={[
                { value: <>~<span data-count="700">700</span></>, label: "pages migrated, zero lost URLs" },
                { value: <><span data-count="90">90</span>+</>, label: "PageSpeed on mobile, up from 37" },
                { value: <span data-count="163">163</span>, label: "CMS blocks for editors" },
              ]}
            />
            <div className="mt-[26px] flex flex-wrap items-center gap-x-[22px] gap-y-2.5 rounded-[20px] border border-haze/16 bg-[rgba(20,10,6,.32)] px-[18px] py-3.5 text-[13.5px] text-[rgba(255,241,232,.9)] tabular-nums">
              <span className="inline-flex items-center gap-2 font-semibold text-white">
                <span aria-hidden="true" className="size-2 rounded-full bg-[#4ade80] shadow-[0_0_0_3px_rgba(74,222,128,.2)]" />
                Core Web Vitals passed · real users, mobile
              </span>
              <span>
                LCP <strong className="font-semibold text-white">2 s</strong>
              </span>
              <span>
                INP <strong className="font-semibold text-white">195 ms</strong>
              </span>
              <span>
                CLS <strong className="font-semibold text-white">0</strong>
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href="https://www.simplynode.io/" target="_blank" rel="noopener noreferrer" data-magnetic className={primaryAction}>
                Visit simplynode.io
                <Icon name="arrow-up-right" className="size-[15px]" />
              </a>
              <ModalButton
                projectType="Multi-page site"
                track={["click_start_project", { section: "case_simplynode" }]}
                className={secondaryAction}
              >
                Plan a similar migration
              </ModalButton>
            </div>
          </div>
          <CaseShot href="https://www.simplynode.io/" domain="simplynode.io" src="/portfolio/simplynode.png" />
        </div>
      </article>

      <article
        id="case-soax"
        aria-labelledby="soax-title"
        data-spot
        data-reveal="0"
        className="k-card relative mt-4 scroll-mt-[84px] overflow-hidden rounded-[clamp(26px,3vw,36px)] p-[clamp(20px,3.4vw,48px)] [--spot-size:640px] [--spot:rgba(255,130,70,.11)]"
      >
        <div className="flex flex-wrap items-center gap-[clamp(28px,4vw,56px)]">
          <div className="min-w-0 flex-[1_1_320px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className={`${badge} bg-haze/6 font-medium text-[#ffe9dc]`}>Case study</span>
              <span className={`${badge} bg-sun font-semibold text-ink`}>Next.js · Headless CMS</span>
            </div>
            <h3 id="soax-title" className="mt-[22px] text-[clamp(34px,4.6vw,58px)] leading-none font-semibold tracking-[-0.042em] text-white">
              SOAX
            </h3>
            <p className="mt-3 text-[clamp(19px,1.9vw,24px)] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-white">
              From slow HubSpot to a fast Next.js marketing site
            </p>
            <p className="mt-3.5 max-w-[34rem] text-[clamp(15px,1.3vw,17px)] leading-[1.6] text-pretty text-[rgba(255,241,232,.88)]">
              HubSpot was costing them speed, so we rebuilt on Next.js with a headless CMS. Load times, organic traffic and
              key-page conversions moved together, with Core Web Vitals green.
            </p>
            <Stats
              items={[
                { value: <><span data-count="3">3</span>×</>, label: "faster page loads" },
                { value: <>+<span data-count="42">42</span>%</>, label: "organic traffic in 3 months" },
                { value: <>+<span data-count="28">28</span>%</>, label: "conversion on key pages" },
              ]}
            />
            <div className="mt-[30px] flex flex-wrap gap-2.5">
              <Link href="/blog/soax-case-study" data-magnetic className={primaryAction}>
                Read the case study
                <Icon name="arrow-up-right" className="size-[15px]" />
              </Link>
              <ModalButton
                projectType="Custom project"
                track={["click_start_project", { section: "case_soax" }]}
                className={secondaryAction}
              >
                Plan a similar rebuild
              </ModalButton>
            </div>
          </div>
          <CaseShot href="https://soax.com/" domain="soax.com" src="/portfolio/soax.webp" />
        </div>
      </article>

      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] gap-4">
        {PROJECTS.map((p, i) => (
          <article key={p.title} data-spot data-reveal={i % 2} aria-labelledby={`proj-${i + 1}`} className="k-card flex flex-col p-3">
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className="block overflow-hidden rounded-[22px] border border-haze/6 bg-canvas"
            >
              <BrowserBar label={p.domain} />
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={p.img}
                  alt=""
                  fill
                  sizes="(max-width: 780px) 92vw, 380px"
                  className="object-cover object-top transition-transform duration-[900ms] ease-out-soft hover:scale-[1.03]"
                />
              </div>
            </a>
            <div className="flex flex-1 flex-col gap-3.5 px-2.5 pt-[18px] pb-2.5">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-[42px] flex-none place-items-center rounded-[14px] bg-cream text-[17px] font-bold tracking-[-0.03em] text-ink"
                >
                  {p.title.charAt(0)}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 id={`proj-${i + 1}`} className="text-[21px] font-semibold tracking-[-0.025em]">
                    {p.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-muted">{p.tags}</p>
                </div>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${p.title} (opens in a new tab)`}
                  className="grid size-11 flex-none place-items-center rounded-full border border-haze/14 text-cream transition-colors duration-[180ms] ease-[ease] hover:border-ember hover:bg-ember hover:text-ember-ink"
                >
                  <Icon name="arrow-up-right" className="size-4" />
                </a>
              </div>
              <p className="text-[15px] leading-[1.55] text-pretty text-quiet">{p.desc}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5">
                {p.hl.map((h) => (
                  <li key={h} className="k-chip">
                    <span aria-hidden="true" className="size-[5px] rounded-[1.5px] bg-ember" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
        <div
          data-spot
          data-reveal="1"
          className="flex min-h-[320px] flex-col items-start justify-center gap-4 rounded-[32px] border border-[rgba(255,190,150,.26)] p-[clamp(28px,3vw,44px)]"
          style={{
            background:
              "radial-gradient(520px circle at var(--mx,-999px) var(--my,-999px),rgba(255,130,70,.16),transparent 42%),linear-gradient(180deg,rgba(255,106,43,.16) 0%,rgba(255,106,43,.03) 100%)",
          }}
        >
          <span className="k-label">Your product next</span>
          <h3 className="text-[clamp(30px,3.4vw,44px)] leading-[1.02] font-semibold tracking-[-0.04em]">Let’s build yours</h3>
          <p className="max-w-[26rem] text-[15px] leading-[1.55] text-pretty text-muted">
            Send a short brief. We reply within 24 hours with a fixed scope and price.
          </p>
          <ModalButton
            magnetic
            track={["click_start_project", { section: "after_projects" }]}
            className="k-btn k-btn-sun mt-1.5 h-[50px] px-[22px] text-[15px]"
          >
            Start a project
            <Icon name="arrow-right" className="size-[15px]" />
          </ModalButton>
        </div>
      </div>
    </section>
  );
}
