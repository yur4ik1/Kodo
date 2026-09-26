import type { ReactNode } from "react";

/* Centered section intro: eyebrow pill, title, lead — each revealed in turn. */
export default function SectionHead({
  id,
  eyebrow,
  title,
  lead,
  leadClassName = "max-w-[38rem]",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  leadClassName?: string;
}) {
  return (
    <div className="mx-auto mb-[clamp(40px,6vw,72px)] flex max-w-[780px] flex-col items-center gap-[18px] text-center">
      <span data-reveal="0" className="k-eyebrow">
        {eyebrow}
      </span>
      <h2 id={id} data-reveal="1" className="k-title">
        {title}
      </h2>
      {lead && (
        <p data-reveal="2" className={`k-lead ${leadClassName}`}>
          {lead}
        </p>
      )}
    </div>
  );
}
