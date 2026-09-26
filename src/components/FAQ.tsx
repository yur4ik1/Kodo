"use client";

import { useState, type ReactNode } from "react";
import Icon from "./Icon";
import ModalButton from "./ModalButton";
import { HOME_FAQ } from "@/lib/site";

/* Accordion; the first answer starts open. Homepage questions by default.
   Emits its own FAQPage JSON-LD, so the schema always matches what's shown. */
export default function FAQ({
  id = "faq",
  title = "Common questions",
  lead = "Pricing, timelines, and how we run design and development engagements.",
  items = HOME_FAQ,
  section = "after_faq",
}: {
  id?: string;
  title?: ReactNode;
  lead?: ReactNode;
  items?: { q: string; a: string }[];
  /** analytics section name for the CTA */
  section?: string;
}) {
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
      className="mx-auto max-w-[1200px] scroll-mt-[84px] px-[clamp(16px,4vw,40px)] py-[clamp(96px,12vw,160px)]"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="flex flex-wrap items-start gap-[clamp(28px,5vw,72px)]">
        <div className="max-w-[420px] min-w-0 flex-[1_1_280px]">
          <span data-reveal="0" className="k-eyebrow">
            FAQ
          </span>
          <h2 id={`${id}-title`} data-reveal="1" className="k-title mt-5 text-[clamp(34px,4.6vw,56px)]">
            {title}
          </h2>
          {lead && (
            <p data-reveal="2" className="mt-4 text-[16px] leading-[1.6] text-pretty text-muted">
              {lead}
            </p>
          )}
          <ModalButton
            data-reveal="3"
            track={["click_start_project", { section }]}
            className="k-btn k-btn-cream mt-6 h-[50px] px-[22px] text-[15px]"
          >
            Still have questions? Let’s talk
          </ModalButton>
        </div>

        <div className="flex min-w-0 flex-[2_1_460px] flex-col gap-2.5">
          {items.map((item, i) => {
            const o = open === i;
            return (
              <div
                key={item.q}
                data-reveal={i}
                className={`rounded-3xl border bg-panel transition-[border-color] duration-[240ms] ease-[ease] ${
                  o ? "border-[rgba(255,130,70,.4)]" : "border-haze/8"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`${id}-b-${i}`}
                    aria-expanded={o}
                    aria-controls={`${id}-p-${i}`}
                    onClick={() => setOpen(o ? -1 : i)}
                    className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 rounded-3xl px-[22px] py-[18px] text-left text-[clamp(16px,1.5vw,18px)] font-semibold tracking-[-0.015em] text-cream"
                  >
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className={`grid size-[34px] flex-none place-items-center rounded-full transition-[transform,background-color] duration-[320ms,240ms] ease-[cubic-bezier(.22,.61,.36,1),ease] ${
                        o ? "bg-ember text-ember-ink [transform:rotate(45deg)]" : "bg-haze/7 text-cream"
                      }`}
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
                    <p className="max-w-[44rem] px-[22px] pb-[22px] text-[15px] leading-[1.6] text-pretty text-muted">{item.a}</p>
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
