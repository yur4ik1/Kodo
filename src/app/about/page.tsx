import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import { StudioFigure } from "@/components/Studio";
import { CaseFeature } from "@/components/ServiceSections";
import Contact from "@/components/Contact";
import Icon, { type IconName } from "@/components/Icon";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Kodo: senior-led Webflow, HubSpot, and Next.js studio. How we scope work, async delivery, and the SOAX performance case study with measurable results.",
};

const principles: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "shield-check",
    title: "Scope you can trust",
    body: "Every engagement starts with a written plan: what we build, what success looks like, and how many revision rounds you get. No mystery line items.",
  },
  {
    icon: "gauge",
    title: "Speed without corner-cutting",
    body: "We optimize for fast launches and Core Web Vitals - performance, accessibility, and maintainable code are part of the default, not upsells.",
  },
  {
    icon: "message-square-text",
    title: "Async-first, always clear",
    body: "We work in writing so decisions are documented. First substantive reply within 24 hours on business days for new inquiries.",
  },
  {
    icon: "life-buoy",
    title: "After launch",
    body: "Packages include post-launch support windows where listed. Need a longer partnership? We do retainers when it makes sense for both sides.",
  },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        crumbs={[{ label: "About" }]}
        eyebrow="Kodo"
        title="Built for teams who want a site that performs - not a six-month deck."
        lead="We are a senior-led studio for UI/UX and engineering on Webflow, HubSpot, and React / Next.js. Engagements can be full turnkey (brief to launch) or implementation-only when your design is approved - you work directly with people who ship, with scope fixed before kickoff."
      />

      <section
        id="studio"
        aria-labelledby="studio-title"
        className="mx-auto max-w-[1200px] scroll-mt-[84px] px-[clamp(16px,4vw,40px)] pt-[clamp(96px,12vw,160px)]"
      >
        <div className="flex flex-wrap items-center gap-[clamp(48px,7vw,104px)]">
          <StudioFigure />
          <div className="min-w-0 flex-[1_1_400px]">
            <span data-reveal="0" className="k-eyebrow">
              Who you work with
            </span>
            <h2 id="studio-title" data-reveal="1" className="k-title mt-5 text-[clamp(32px,4.6vw,56px)]">
              Yurii Kachan - lead
            </h2>
            <p data-reveal="2" className="k-lead mt-5 max-w-[36rem] text-lead">
              Small by design: you talk to the same person from brief through launch. No pitch deck team that disappears
              after the sale.
            </p>
            <a
              data-reveal="3"
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-peach transition-colors duration-[180ms] ease-[ease] hover:text-white"
            >
              LinkedIn (verify before you hire)
              <Icon name="arrow-up-right" className="size-[15px]" />
            </a>
          </div>
        </div>
      </section>

      <section
        id="principles"
        aria-labelledby="principles-title"
        className="mx-auto max-w-[1200px] scroll-mt-[84px] px-[clamp(16px,4vw,40px)] pt-[clamp(96px,12vw,160px)]"
      >
        <SectionHead id="principles-title" eyebrow="Principles" title="How we work" />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-4">
          {principles.map((p, i) => (
            <div key={p.title} data-spot data-reveal={i % 2} className="k-card flex gap-[18px] p-7">
              <span aria-hidden="true" className="k-tile size-[46px] rounded-2xl">
                <Icon name={p.icon} className="size-[22px]" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[clamp(18px,1.6vw,21px)] leading-[1.25] font-semibold tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-1.5 text-[15px] leading-[1.55] text-pretty text-muted">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CaseFeature
        id="proof"
        badge="Proof of delivery"
        title="SOAX: HubSpot → Next.js case study"
        href="/blog/soax-case-study"
        cta="Read the case study"
      />

      <div className="pt-[clamp(96px,12vw,160px)]">
        <Contact section="about_cta" />
      </div>
    </SiteShell>
  );
}
