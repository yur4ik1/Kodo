"use client";

import { useState, type ReactNode } from "react";
import Icon from "./Icon";
import { useLocale } from "./LocaleProvider";

/* Accordion; the first answer starts open. Emits its own FAQPage JSON-LD,
   so the schema always matches what's shown. */
export default function FAQ({
  id = "faq",
  title,
  lead,
  items,
}: {
  id?: string;
  title: ReactNode;
  lead?: ReactNode;
  items: { q: string; a: string }[];
}) {
  const ui = useLocale().t.faq;
  const [open, setOpen] = useState(0);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="k-wrap scroll-mt-[84px] pb-[clamp(120px,18vw,240px)]"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="flex flex-wrap items-start gap-[clamp(28px,5vw,72px)]">
        <div className="max-w-[420px] min-w-0 flex-[1_1_280px]">
          <p data-reveal="0" className="k-eyebrow">
            {ui.eyebrow}
          </p>
          <h2 id={`${id}-title`} data-reveal="1" className="k-title mt-4 text-[clamp(34px,4.6vw,64px)]">
            {title}
          </h2>
          {lead && (
            <p data-reveal="2" className="mt-4 text-[16px] leading-[1.6] text-pretty text-muted">
              {lead}
            </p>
          )}
        </div>

        <div className="min-w-0 flex-[2_1_460px] border-b border-line/12">
          {items.map((item, i) => {
            const o = open === i;
            return (
              <div
                key={item.q}
                data-reveal={i}
                className="border-t border-line/12"
              >
                <h3>
                  <button
                    type="button"
                    id={`${id}-b-${i}`}
                    aria-expanded={o}
                    aria-controls={`${id}-p-${i}`}
                    onClick={() => setOpen(o ? -1 : i)}
                    className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 py-6 text-left text-[clamp(19px,1.8vw,24px)] font-medium tracking-[-0.02em] text-fg"
                  >
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className={`grid size-[34px] flex-none place-items-center rounded-full border border-line/22 transition-transform duration-[320ms] ease-[cubic-bezier(.22,.61,.36,1)] ${o ? "[transform:rotate(45deg)]" : ""}`}
                    >
                      <Icon name="plus" className="size-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`${id}-p-${i}`}
                  role="region"
                  aria-labelledby={`${id}-b-${i}`}
                  aria-hidden={!o}
                  className={`grid transition-[grid-template-rows] duration-[360ms] ease-out-soft ${o ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[44rem] pr-12 pb-7 text-[16px] leading-[1.65] text-pretty text-muted">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
