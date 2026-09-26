import type { ReactNode } from "react";
import Breadcrumbs, { type BreadcrumbItem } from "./Breadcrumbs";

/* Subpage opener in the homepage hero language: starfield panel, meteor
   streak, planet horizon, pulse eyebrow and a sheen title. Put an accent
   phrase in <span className="k-text-fire">…</span> inside the title. */
export default function PageHero({
  crumbs,
  crumbHome,
  crumbLabel,
  eyebrow,
  title,
  lead,
  children,
  size = "lg",
  horizon = true,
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
  horizon?: boolean;
}) {
  return (
    <div className="p-[clamp(8px,1.4vw,18px)]">
      <section
        id="top"
        aria-labelledby="page-title"
        className={`k-panel px-[clamp(16px,4vw,48px)] pt-[clamp(124px,15vw,176px)] text-center ${
          horizon ? "pb-[clamp(150px,16vw,220px)]" : "pb-[clamp(64px,8vw,104px)]"
        }`}
      >
        <canvas data-stars aria-hidden="true" className="pointer-events-none absolute inset-0 z-[-1] size-full" />
        <div
          aria-hidden="true"
          className="absolute top-[16%] left-[-4%] z-[-1] h-px w-[36%] origin-left rotate-[22deg] bg-[linear-gradient(90deg,transparent,rgba(255,130,70,.9)_65%,transparent)] shadow-[0_0_16px_rgba(255,130,70,.55)]"
        />
        {horizon && <div aria-hidden="true" className="k-horizon top-[calc(100%_-_120px)] z-[-1] rotate-[-3deg]" />}

        <div className="mx-auto flex max-w-[980px] flex-col items-center">
          <div data-intro="0">
            <Breadcrumbs items={crumbs} home={crumbHome} label={crumbLabel} />
          </div>
          {eyebrow && (
            <div
              data-intro="0"
              className="mt-6 inline-flex min-h-10 items-center gap-2.5 rounded-full border border-haze/10 bg-haze/6 py-1.5 pr-4 pl-3.5 text-[14px] font-semibold text-soft"
            >
              <span aria-hidden="true" className="k-pulse size-2 rounded-full bg-ember" />
              {eyebrow}
            </div>
          )}
          <h1
            id="page-title"
            data-intro="1"
            className={`mt-7 bg-[linear-gradient(180deg,#fffaf6_30%,#cdb6a7_120%)] bg-clip-text pb-[.06em] font-semibold text-balance text-transparent ${
              size === "lg"
                ? "text-[clamp(40px,6.4vw,88px)] leading-[.98] tracking-[-0.048em]"
                : "text-[clamp(34px,5vw,64px)] leading-[1.04] tracking-[-0.04em]"
            }`}
          >
            {title}
          </h1>
          {lead && (
            <p data-intro="2" className="mt-[22px] max-w-[40rem] text-[clamp(16px,1.5vw,19px)] leading-[1.6] text-pretty text-lead">
              {lead}
            </p>
          )}
          {children && (
            <div data-intro="3" className="mt-9 flex w-full flex-col items-center gap-[26px]">
              {children}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
