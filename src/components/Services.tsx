import Link from "next/link";
import { GlossBadge } from "./CodeWindow";
import Icon, { type IconName } from "./Icon";
import ModalButton from "./ModalButton";
import SectionHead from "./SectionHead";
import { localePath, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/en";

/* Language-neutral part of each card; text comes from dict.home.services.items (same order) */
const SERVICES: { icon: IconName; page?: string; type: string }[] = [
  { icon: "webflow", page: "/webflow-development", type: "Multi-page site" },
  { icon: "atom", page: "/react-development", type: "React app" },
  { icon: "hubspot", page: "/hubspot-development", type: "HubSpot theme" },
  { icon: "pen-tool", type: "Design + Development" },
  { icon: "wrench", type: "Custom project" },
];

export default function Services({ t, locale }: { t: Dict["home"]["services"]; locale: Locale }) {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="mx-auto max-w-[1200px] scroll-mt-[84px] px-[clamp(16px,4vw,40px)] pt-[clamp(88px,11vw,150px)]"
    >
      <SectionHead id="services-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4">
        {SERVICES.map((s, i) => {
          const c = t.items[i];
          return (
            <div key={s.type} data-spot data-reveal={i % 3} className="k-card flex flex-col p-7">
              <div className="flex items-start justify-between gap-3">
                <span aria-hidden="true" className="k-tile size-[54px] rounded-[18px]">
                  <Icon name={s.icon} className="size-6" />
                </span>
                <span className="k-label pt-1">{c.label}</span>
              </div>
              <h3 className="mt-[26px] text-[23px] leading-[1.2] font-semibold tracking-[-0.025em]">{c.title}</h3>
              <p className="mt-2.5 flex-1 text-[15px] leading-[1.55] text-pretty text-muted">{c.desc}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {c.tags.map((tag) => (
                  <li key={tag} className="k-chip">
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-[22px] flex flex-wrap items-center justify-between gap-3 border-t border-line/8 pt-3.5">
                <ModalButton
                  projectType={s.type}
                  track={["click_service_estimate", { service: s.type }]}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-[15px] font-semibold text-accent-ink transition-colors duration-[180ms] ease-[ease] hover:text-fg"
                >
                  {t.quote}
                  <Icon name="arrow-right" className="size-[15px]" />
                </ModalButton>
                {s.page && (
                  <Link
                    href={localePath(locale, s.page)}
                    className="inline-flex min-h-11 items-center gap-1.5 text-[14px] text-muted transition-colors duration-[180ms] ease-[ease] hover:text-fg"
                  >
                    {t.more}
                    <span className="sr-only">
                      {" "}
                      {t.moreAbout} {c.title}
                    </span>
                    <Icon name="arrow-up-right" className="size-[13px]" />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
        <div data-spot data-reveal="2" className="k-card-feature flex min-h-[300px] flex-col justify-between gap-7 p-7">
          <div>
            <h3 className="text-[clamp(26px,2.6vw,32px)] leading-[1.08] font-semibold tracking-[-0.035em] text-fg">
              {t.cta.title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.55] text-pretty text-muted">{t.cta.text}</p>
          </div>
          {/* The three platforms as glossy badges, overlapping */}
          <div aria-hidden="true" className="flex">
            {SERVICES.filter((s) => s.page).map((s, i) => (
              <GlossBadge key={s.icon} icon={s.icon} className={`size-14 ${i ? "-ml-3" : ""}`} />
            ))}
          </div>
          <ModalButton
            magnetic
            track={["click_service_estimate", { service: "not_sure" }]}
            className="k-btn k-btn-primary h-[50px] self-start px-[22px] text-[15px]"
          >
            {t.cta.button}
            <Icon name="arrow-right" className="size-[15px]" />
          </ModalButton>
        </div>
      </div>
    </section>
  );
}
