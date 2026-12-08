import type { ReactNode } from "react";
import Breadcrumbs, { type BreadcrumbItem } from "./Breadcrumbs";

/* Subpage opener in the homepage hero language: breadcrumb, muted label,
   a large title and the lead, left-aligned. Put a second phrase in
   <span className="k-text-accent">…</span> inside the title. */
export default function PageHero({
  crumbs,
  crumbHome,
  crumbLabel,
  eyebrow,
  title,
  lead,
  children,
  size = "lg",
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
}) {
  return (
    <section id="top" aria-labelledby="page-title" className="k-wrap pt-[clamp(140px,20vh,220px)] pb-[clamp(72px,10vw,140px)]">
      <div data-intro="0">
        <Breadcrumbs items={crumbs} home={crumbHome} label={crumbLabel} className="justify-start" />
      </div>
      {eyebrow && (
        <p data-intro="0" className="k-eyebrow mt-8">
          {eyebrow}
        </p>
      )}
      <h1
        id="page-title"
        data-intro="1"
        className={`mt-5 max-w-[16ch] font-medium text-balance ${
          size === "lg"
            ? "text-[clamp(44px,8vw,120px)] leading-[.95] tracking-[-0.05em]"
            : "max-w-[22ch] text-[clamp(36px,5.4vw,72px)] leading-[1.02] tracking-[-0.045em]"
        }`}
      >
        {title}
      </h1>
      {lead && (
        <p data-intro="2" className="k-lead mt-[clamp(24px,3vw,36px)] max-w-[38rem]">
          {lead}
        </p>
      )}
      {children && (
        <div data-intro="3" className="mt-[clamp(32px,4vw,48px)] flex flex-col items-start gap-7">
          {children}
        </div>
      )}
    </section>
  );
}
