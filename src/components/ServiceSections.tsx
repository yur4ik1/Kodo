import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "./Icon";
import ModalButton from "./ModalButton";
import SectionHead from "./SectionHead";
import SectionLink from "./SectionLink";

/* Building blocks for the Webflow / React / HubSpot pages, in the homepage
   design language. Shared sections (Process, Pricing, FAQ, Contact) come
   from the homepage components. */

const section = "mx-auto max-w-[1200px] scroll-mt-[84px] px-[clamp(16px,4vw,40px)]";

export function ServiceActions({ track }: { track: string }) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <ModalButton
        magnetic
        track={["click_start_project", { section: track }]}
        className="k-btn k-btn-sun k-btn-sun-glow h-14 px-[30px] text-[16px]"
      >
        Start a project
        <Icon name="arrow-right" className="size-4" />
      </ModalButton>
      <SectionLink hash="#work" data-magnetic className="k-btn k-btn-ghost h-14 px-7 text-[16px]">
        See our work
      </SectionLink>
      <ModalButton
        mode="audit"
        magnetic
        track={["click_free_audit", { section: track }]}
        className="k-btn k-btn-cream h-14 px-7 text-[16px]"
      >
        Get a free audit
      </ModalButton>
    </div>
  );
}

export function FeatureGrid({
  id = "features",
  eyebrow = "What you get",
  title,
  items,
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  items: { title: string; description: string }[];
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${section} pt-[clamp(88px,11vw,150px)]`}>
      <SectionHead id={`${id}-title`} eyebrow={eyebrow} title={title} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-4">
        {items.map((f, i) => (
          <div key={f.title} data-spot data-reveal={i % 3} className="k-card flex flex-col p-7">
            <span className="self-start bg-[linear-gradient(180deg,#ffb07a_0%,rgba(255,122,61,.12)_100%)] bg-clip-text pb-[.04em] text-[44px] leading-[.9] font-semibold tracking-[-0.05em] text-transparent tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-6 text-[23px] leading-[1.2] font-semibold tracking-[-0.025em]">{f.title}</h3>
            <p className="mt-2.5 text-[15px] leading-[1.55] text-pretty text-muted">{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* Split list: title on the left, checked rows on the right */
export function Checklist({
  id,
  eyebrow,
  title,
  items,
  columns = 1,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  items: string[];
  columns?: 1 | 2;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${section} pt-[clamp(96px,12vw,160px)]`}>
      <div className="flex flex-wrap items-start gap-[clamp(28px,5vw,72px)]">
        <div className="max-w-[420px] min-w-0 flex-[1_1_280px]">
          <span data-reveal="0" className="k-eyebrow">
            {eyebrow}
          </span>
          <h2 id={`${id}-title`} data-reveal="1" className="k-title mt-5 text-[clamp(34px,4.6vw,56px)]">
            {title}
          </h2>
        </div>
        <ul className={`grid min-w-0 flex-[2_1_460px] gap-x-8 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
          {items.map((t, i) => (
            <li
              key={t}
              data-reveal={i % 4}
              className="flex items-start gap-3.5 border-t border-haze/8 py-[18px] text-[17px] leading-[1.45] text-dim"
            >
              <span
                aria-hidden="true"
                className="grid size-6 flex-none place-items-center rounded-full bg-[rgba(255,130,70,.16)] text-peach"
              >
                <Icon name="check" className="size-3.5" />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Case study cards linking to live sites */
export function CaseGrid({
  id = "cases",
  eyebrow = "Case study",
  title,
  items,
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  items: readonly { title: string; body: string; tags: readonly string[]; href: string; cta: string }[];
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${section} pt-[clamp(96px,12vw,160px)]`}>
      <SectionHead id={`${id}-title`} eyebrow={eyebrow} title={title} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-4">
        {items.map((s, i) => (
          <article key={s.title} data-spot data-reveal={i % 2} className="k-card flex flex-col p-[clamp(24px,3vw,40px)]">
            <h3 className="text-[clamp(24px,2.6vw,32px)] leading-[1.1] font-semibold tracking-[-0.035em] text-balance">{s.title}</h3>
            <p className="mt-4 flex-1 text-[15px] leading-[1.6] text-pretty text-muted">{s.body}</p>
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {s.tags.map((t) => (
                <li key={t} className="k-chip">
                  <span aria-hidden="true" className="size-[5px] rounded-[1.5px] bg-ember" />
                  {t}
                </li>
              ))}
            </ul>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-semibold text-peach transition-colors duration-[180ms] ease-[ease] hover:text-white"
            >
              {s.cta}
              <Icon name="arrow-up-right" className="size-[15px]" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

/* One featured case on the ember card */
export function CaseFeature({
  id = "case",
  badge = "Case study",
  title,
  body,
  tags = [],
  href,
  cta,
}: {
  id?: string;
  badge?: string;
  title: ReactNode;
  body?: ReactNode;
  tags?: string[];
  href: string;
  cta: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${section} pt-[clamp(96px,12vw,160px)]`}>
      <article
        data-spot
        data-reveal="0"
        className="k-card-ember rounded-[clamp(26px,3vw,36px)] border-[rgba(255,190,150,.28)] p-[clamp(24px,3.4vw,48px)] shadow-[0_40px_80px_-44px_rgba(255,106,43,.6)]"
      >
        <span className="inline-flex min-h-[30px] items-center rounded-full bg-[rgba(20,10,6,.3)] px-3 py-1 text-[13px] font-medium text-[#ffe9dc]">
          {badge}
        </span>
        <h2
          id={`${id}-title`}
          className="mt-[22px] max-w-[44rem] text-[clamp(30px,4vw,48px)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance text-white"
        >
          {title}
        </h2>
        {body && (
          <p className="mt-3.5 max-w-[40rem] text-[clamp(15px,1.3vw,17px)] leading-[1.6] text-pretty text-[rgba(255,241,232,.88)]">{body}</p>
        )}
        {tags.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {tags.map((t) => (
              <li key={t} className="inline-flex min-h-[30px] items-center rounded-full bg-sun px-3 py-1 text-[13px] font-semibold text-ink">
                {t}
              </li>
            ))}
          </ul>
        )}
        <Link href={href} data-magnetic className="k-btn k-btn-cream mt-7 h-[50px] px-[22px] text-[15px]">
          {cta}
          <Icon name="arrow-right" className="size-[15px]" />
        </Link>
      </article>
    </section>
  );
}
