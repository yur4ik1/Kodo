import type { ReactNode } from "react";

/* Building blocks for the Webflow / React / HubSpot pages, in the homepage
   design language. Shared sections (Process, FAQ, Contact) come from the
   homepage components. */


const section = "k-wrap scroll-mt-[84px] pb-[clamp(120px,18vw,240px)]";
const heading = "text-[clamp(22px,2vw,28px)] leading-[1.2] font-medium tracking-[-0.03em]";

/* Numbered features under a hairline */
export function FeatureGrid({
  id = "features",
  title,
  items,
}: {
  id?: string;
  title: ReactNode;
  items: { title: string; text: string }[];
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={section}>
      <h2 id={`${id}-title`} data-reveal="0" className="k-title mb-[clamp(40px,6vw,80px)] text-[clamp(34px,4.8vw,64px)]">
        {title}
      </h2>
      <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-[clamp(40px,5vw,72px)]">
        {items.map((f, i) => (
          <li key={f.title} data-reveal={i % 3} className="border-t border-line pt-6">
            <span className="k-num">0{i + 1}</span>
            <h3 className={`mt-[18px] ${heading}`}>{f.title}</h3>
            <p className="mt-3.5 text-[16px] leading-[1.6] text-pretty text-muted">{f.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* Title on the left, a hairline list on the right */
export function Checklist({
  id,
  title,
  items,
  columns = 1,
}: {
  id: string;
  title: ReactNode;
  items: string[];
  columns?: 1 | 2;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={section}>
      <div className="flex flex-wrap items-start gap-[clamp(28px,5vw,72px)]">
        <div className="max-w-[460px] min-w-0 flex-[1_1_280px]">
          <h2 id={`${id}-title`} data-reveal="0" className="k-title text-[clamp(34px,4.6vw,64px)]">
            {title}
          </h2>
        </div>
        <ul className={`grid min-w-0 flex-[2_1_460px] gap-x-10 border-b border-line/12 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
          {items.map((t, i) => (
            <li
              key={t}
              data-reveal={i % 4}
              className="grid grid-cols-[40px_minmax(0,1fr)] border-t border-line/12 py-5 text-[clamp(18px,1.6vw,21px)] leading-[1.4] tracking-[-0.01em]"
            >
              <span className="k-num pt-1">{String(i + 1).padStart(2, "0")}</span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
