import Link from "next/link";
import Icon, { type IconName } from "./Icon";
import ModalButton from "./ModalButton";
import SectionHead from "./SectionHead";

const SERVICES: {
  icon: IconName;
  label: string;
  title: string;
  desc: string;
  tags: string[];
  page?: string;
  type: string;
}[] = [
  {
    icon: "webflow",
    label: "For fast launch",
    title: "Webflow Websites",
    desc: "Marketing sites with optional UI/UX, or a pixel-perfect build from your handoff. Weeks, not months.",
    tags: ["Fast and responsive", "Easy to manage", "Built for conversions"],
    page: "/webflow-development",
    type: "Multi-page site",
  },
  {
    icon: "atom",
    label: "For scale",
    title: "Custom React Apps",
    desc: "When your product needs more than a simple website: dashboards, SaaS interfaces, internal tools.",
    tags: ["Scalable architecture", "Integrations & logic", "Long-term growth"],
    page: "/react-development",
    type: "React app",
  },
  {
    icon: "hubspot",
    label: "HubSpot",
    title: "HubSpot Themes & Modules",
    desc: "Custom HubSpot themes and modules. Design and build together, or implementation from approved files.",
    tags: ["Custom themes", "Custom modules", "HubSpot CMS"],
    page: "/hubspot-development",
    type: "HubSpot theme",
  },
  {
    icon: "pen-tool",
    label: "Turnkey",
    title: "Design & Development",
    desc: "End to end: discovery, UI/UX, build and launch. Or dev-only when your design is already signed off.",
    tags: ["UI/UX design", "Webflow or React", "Ready to launch"],
    type: "Design + Development",
  },
  {
    icon: "wrench",
    label: "Ongoing support",
    title: "Maintenance & Retainer",
    desc: "We keep your product running so you don’t have to think about it. Updates, features, fixes, performance.",
    tags: ["Updates & improvements", "Performance", "Long-term support"],
    type: "Custom project",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="mx-auto max-w-[1200px] scroll-mt-[84px] px-[clamp(16px,4vw,40px)] pt-[clamp(88px,11vw,150px)]"
    >
      <SectionHead
        id="services-title"
        eyebrow="What we do"
        title="Systems you can run without us"
        lead="Marketing sites, HubSpot themes and React products. Scoped in writing, then shipped with performance and CMS ergonomics built in."
      />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4">
        {SERVICES.map((s, i) => (
          <div key={s.title} data-spot data-reveal={i % 3} className="k-card flex flex-col p-7">
            <div className="flex items-start justify-between gap-3">
              <span aria-hidden="true" className="k-tile size-[54px] rounded-[18px] shadow-[inset_0_1px_0_rgba(255,236,220,.1)]">
                <Icon name={s.icon} className="size-6" />
              </span>
              <span className="k-label pt-1">{s.label}</span>
            </div>
            <h3 className="mt-[26px] text-[23px] leading-[1.2] font-semibold tracking-[-0.025em]">{s.title}</h3>
            <p className="mt-2.5 flex-1 text-[15px] leading-[1.55] text-pretty text-muted">{s.desc}</p>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {s.tags.map((t) => (
                <li key={t} className="k-chip">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-[22px] flex flex-wrap items-center justify-between gap-3 border-t border-haze/8 pt-3.5">
              <ModalButton
                projectType={s.type}
                track={["click_service_estimate", { service: s.title }]}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-[15px] font-semibold text-peach transition-colors duration-[180ms] ease-[ease] hover:text-white"
              >
                Get a scoped quote
                <Icon name="arrow-right" className="size-[15px]" />
              </ModalButton>
              {s.page && (
                <Link
                  href={s.page}
                  className="inline-flex min-h-11 items-center gap-1.5 text-[14px] text-muted transition-colors duration-[180ms] ease-[ease] hover:text-cream"
                >
                  Learn more
                  <Icon name="arrow-up-right" className="size-[13px]" />
                </Link>
              )}
            </div>
          </div>
        ))}
        <div data-spot data-reveal="2" className="k-card-ember flex min-h-[300px] flex-col justify-between gap-7 p-7">
          <div>
            <h3 className="text-[clamp(26px,2.6vw,32px)] leading-[1.08] font-semibold tracking-[-0.035em] text-white">
              Not sure what you need?
            </h3>
            <p className="mt-3 text-[15px] leading-[1.55] text-pretty text-[rgba(255,241,232,.9)]">
              Tell us the goal. We’ll scope the fastest path and send a fixed quote within 24 hours.
            </p>
          </div>
          <ModalButton
            magnetic
            track={["click_service_estimate", { service: "not_sure" }]}
            className="k-btn k-btn-cream h-[50px] self-start px-[22px] text-[15px]"
          >
            Get a scoped quote
            <Icon name="arrow-right" className="size-[15px]" />
          </ModalButton>
        </div>
      </div>
    </section>
  );
}
