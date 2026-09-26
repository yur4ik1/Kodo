import type { ReactNode } from "react";
import Icon, { type IconName } from "./Icon";
import ModalButton from "./ModalButton";

export type ProcessStep = { title: string; text: string; icon?: IconName };

const HOME_STEPS: ProcessStep[] = [
  { icon: "search", title: "Quick audit", text: "We analyze your needs and current setup." },
  { icon: "file-text", title: "Clear plan", text: "Written scope: UX/UI if needed, build, milestones and revision rounds." },
  {
    icon: "pen-tool",
    title: "Design & build",
    text: "UI/UX when required, then implementation. Performance and conversion stay non-negotiable.",
  },
  { icon: "rocket", title: "Launch", text: "Your site or product goes live: documented, tested and ready to perform." },
  { icon: "wrench", title: "Support", text: "We stay with you if needed: updates, fixes and new features on a retainer." },
];

const HOME_NOTE = (
  <>
    <strong className="font-semibold text-cream">What you can expect:</strong> a first substantive reply within 24 hours on
    business days, scope and deliverables in writing before we invoice, and revision rounds exactly as agreed.
  </>
);

/* Sticky intro + numbered steps. Homepage copy by default; service pages pass their own. */
export default function Process({
  id = "process",
  title = "Async by default. No meeting theatre.",
  lead = "Clear steps, fast execution and zero unnecessary complexity. Updates come as Notion notes and Loom videos, so you always know what’s happening without scheduling calls.",
  note = HOME_NOTE,
  steps = HOME_STEPS,
  section = "process",
}: {
  id?: string;
  title?: ReactNode;
  lead?: ReactNode;
  note?: ReactNode;
  steps?: ProcessStep[];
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
            Process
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
              className="mt-6 rounded-[22px] border border-[rgba(255,130,70,.2)] bg-[rgba(255,130,70,.07)] px-5 py-[18px] text-[14px] leading-[1.6] text-quiet"
            >
              {note}
            </div>
          )}
          <ModalButton
            data-reveal="4"
            magnetic
            track={["click_start_project", { section }]}
            className="k-btn k-btn-sun mt-6 h-[52px] px-6 text-[15px]"
          >
            Start a project
            <Icon name="arrow-right" className="size-[15px]" />
          </ModalButton>
        </div>

        <ol className="min-w-0 flex-[1.3_1_420px] border-t border-haze/8">
          {steps.map((p, i) => (
            <li
              key={p.title}
              data-reveal={i}
              className={`grid items-start gap-[clamp(16px,2.4vw,32px)] border-b border-haze/8 py-[clamp(24px,3vw,34px)] ${
                p.icon ? "grid-cols-[auto_minmax(0,1fr)_auto]" : "grid-cols-[auto_minmax(0,1fr)]"
              }`}
            >
              <span className="bg-[linear-gradient(180deg,#ffb07a_0%,rgba(255,122,61,.12)_100%)] bg-clip-text pb-[.04em] text-[clamp(40px,4.6vw,56px)] leading-[.9] font-semibold tracking-[-0.05em] text-transparent tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="text-[clamp(20px,2vw,25px)] leading-[1.2] font-semibold tracking-[-0.025em]">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-pretty text-muted">{p.text}</p>
              </div>
              {p.icon && (
                <span aria-hidden="true" className="grid size-11 place-items-center rounded-[14px] border border-haze/10 bg-haze/4 text-peach">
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
