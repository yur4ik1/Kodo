import type { ReactNode } from "react";
import Blueprint, { SPLIT_NODES } from "./Blueprint";
import Breadcrumbs, { type BreadcrumbItem } from "./Breadcrumbs";

/* Subpage opener in the homepage hero language: blueprint panel, eyebrow
   label and a sheen title. With `art` it takes the home layout (art left,
   text right); without it the text is centred over an indigo aurora.
   Put an accent phrase in <span className="k-text-accent">…</span>. */
export default function PageHero({
  crumbs,
  crumbHome,
  crumbLabel,
  eyebrow,
  title,
  lead,
  children,
  size = "lg",
  art,
}: {
  crumbs: BreadcrumbItem[];
  crumbHome: BreadcrumbItem;
  crumbLabel: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  /** actions, chips, meta — rendered under the lead */
  children?: ReactNode;
  size?: "lg" | "md";
  /** illustration; switches to the split layout */
  art?: ReactNode;
}) {
  const split = art != null;
  const titleSize = split
    ? "text-[clamp(36px,4.4vw,66px)] leading-[1] tracking-[-0.045em]"
    : size === "lg"
      ? "text-[clamp(40px,6.4vw,88px)] leading-[.98] tracking-[-0.048em]"
      : "text-[clamp(34px,5vw,64px)] leading-[1.04] tracking-[-0.04em]";

  const text = (
    <>
      <div data-intro="0">
        <Breadcrumbs items={crumbs} home={crumbHome} label={crumbLabel} className={split ? "justify-start" : "justify-center"} />
      </div>
      {eyebrow && (
        <p data-intro="0" className="k-eyebrow mt-7">
          {eyebrow}
        </p>
      )}
      <h1 id="page-title" data-intro="1" className={`k-text-ink mt-6 pb-[.06em] font-bold text-balance ${titleSize}`}>
        {title}
      </h1>
      {lead && (
        <p data-intro="2" className="mt-[22px] max-w-[40rem] text-[clamp(16px,1.5vw,19px)] leading-[1.6] text-pretty text-lead">
          {lead}
        </p>
      )}
      {children && (
        <div data-intro="3" className={`mt-9 flex w-full flex-col gap-[26px] ${split ? "items-start" : "items-center"}`}>
          {children}
        </div>
      )}
    </>
  );

  return (
    <div className="p-[clamp(8px,1.4vw,18px)]">
      <section
        id="top"
        aria-labelledby="page-title"
        className={`k-panel px-[clamp(16px,4vw,56px)] pt-[clamp(124px,15vw,176px)] pb-[clamp(64px,8vw,104px)] ${split ? "" : "text-center"}`}
      >
        <Blueprint nodes={split ? SPLIT_NODES : undefined} />
        {split ? (
          <div className="mx-auto grid max-w-[1240px] items-center gap-x-[clamp(32px,5vw,88px)] gap-y-16 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)]">
            <div className="min-w-0 lg:order-2">{text}</div>
            <div data-intro="4" className="min-w-0 lg:order-1">
              {art}
            </div>
          </div>
        ) : (
          <>
            <div aria-hidden="true" className="k-aurora top-[30%]" />
            <div className="mx-auto flex max-w-[980px] flex-col items-center">{text}</div>
          </>
        )}
      </section>
    </div>
  );
}
