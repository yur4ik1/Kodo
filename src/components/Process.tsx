import type { ReactNode } from "react";
import Icon, { type IconName } from "./Icon";
import ModalButton from "./ModalButton";

export type ProcessStep = { title: string; text: string; icon?: IconName };

/* Sticky intro + numbered steps (icons optional). */
export default function Process({
  id = "process",
  eyebrow,
  title,
  lead,
  note,
  steps,
  cta,
  section = "process",
}: {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  note?: ReactNode;
  steps: ProcessStep[];
  cta: string;
  /** analytics section name for the CTA */
  section?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto max-w-[1200px] scroll-mt-[84px] px-[clamp(16px,4vw,40px)] pt-[clamp(96px,12vw,160px)]"
    >
      <div className="flex flex-wrap items-start gap-[clamp(40px,6vw,88px)]">
        {/* Sticky only while the columns sit side by side */}
        <div className="max-w-[440px] min-w-0 flex-[1_1_320px] min-[900px]:sticky min-[900px]:top-[110px]">
          <span data-reveal="0" className="k-eyebrow">
            {eyebrow}
          </span>
          <h2 id={`${id}-title`} data-reveal="1" className="k-title mt-5 text-[clamp(34px,4.8vw,58px)]">
            {title}
          </h2>
          <p data-reveal="2" className="k-lead mt-[18px]">
            {lead}
          </p>
          {note && (
            <div
              data-reveal="3"
              className="mt-6 rounded-[22px] border border-accent/20 bg-accent-soft/80 px-5 py-[18px] text-[14px] leading-[1.6] text-quiet"
            >
              {note}
            </div>
          )}
          <ModalButton
            data-reveal="4"
            magnetic
            track={["click_start_project", { section }]}
            className="k-btn k-btn-primary mt-6 h-[52px] px-6 text-[15px]"
          >
            {cta}
            <Icon name="arrow-right" className="size-[15px]" />
          </ModalButton>
        </div>

        <ol className="min-w-0 flex-[1.3_1_420px] border-t border-line/8">
          {steps.map((p, i) => (
            <li
              key={p.title}
              data-reveal={i}
              className={`grid items-start gap-[clamp(16px,2.4vw,32px)] border-b border-line/8 py-[clamp(24px,3vw,34px)] ${
                p.icon ? "grid-cols-[auto_minmax(0,1fr)_auto]" : "grid-cols-[auto_minmax(0,1fr)]"
              }`}
            >
              <span className="k-num pb-[.04em] text-[clamp(40px,4.6vw,56px)] leading-[.9] font-semibold tracking-[-0.05em] tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="text-[clamp(20px,2vw,25px)] leading-[1.2] font-semibold tracking-[-0.025em]">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-pretty text-muted">{p.text}</p>
              </div>
              {p.icon && (
                <span aria-hidden="true" className="k-tile size-11 rounded-[14px]">
                  <Icon name={p.icon} className="size-5" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
