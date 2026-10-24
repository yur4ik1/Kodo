import type { ReactNode } from "react";
import Blueprint from "./Blueprint";
import Icon, { type IconName } from "./Icon";
import ModalButton from "./ModalButton";
import TrustChips from "./TrustChips";
import type { Dict } from "@/i18n/en";
import { CONTACT, SOCIALS } from "@/lib/site";

/* Closing CTA panel with the blueprint backdrop and aurora. Labels from dict.home.contact;
   service pages and posts pass their own eyebrow / title / lead. */
export default function Contact({
  t,
  id = "contact",
  eyebrow = t.eyebrow,
  title = t.title,
  lead = t.lead,
  section = "contact",
  direct = true,
}: {
  t: Dict["home"]["contact"];
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  /** analytics section name for the CTAs */
  section?: string;
  /** show the "Or reach out directly" channels */
  direct?: boolean;
}) {
  const channels: { label: string; href: string; icon: IconName; external: boolean }[] = [
    ...SOCIALS.map((s) => ({ ...s, external: true })),
    { label: t.email, href: `mailto:${CONTACT.email}`, icon: "mail", external: false },
  ];

  return (
    <div className="px-[clamp(8px,1.4vw,18px)]">
      <section
        id={id}
        aria-labelledby={`${id}-title`}
        className="k-panel scroll-mt-3 px-[clamp(16px,4vw,48px)] pt-[clamp(88px,11vw,150px)] pb-[clamp(88px,11vw,150px)] text-center"
      >
        <Blueprint />
        <div aria-hidden="true" className="k-aurora top-[34%]" />
        <div className="mx-auto flex max-w-[860px] flex-col items-center">
          <span data-reveal="0" className="k-eyebrow">
            {eyebrow}
          </span>
          <h2
            id={`${id}-title`}
            data-reveal="1"
            className="mt-6 k-text-ink pb-[.06em] text-[clamp(40px,7vw,96px)] leading-none font-bold tracking-[-0.05em] text-balance"
          >
            {title}
          </h2>
          <p data-reveal="2" className="mt-5 max-w-[36rem] text-[clamp(16px,1.5vw,19px)] leading-[1.6] text-pretty text-lead">
            {lead}
          </p>
          <div data-reveal="3" className="mt-9 flex flex-wrap justify-center gap-3">
            <ModalButton
              mode="audit"
              magnetic
              track={["click_get_audit", { section }]}
              className="k-btn k-btn-primary k-btn-glow h-14 px-[30px] text-[16px]"
            >
              {t.audit}
              <Icon name="arrow-right" className="size-4" />
            </ModalButton>
            <ModalButton magnetic track={["click_start_project", { section }]} className="k-btn k-btn-light h-14 px-7 text-[16px]">
              {t.start}
            </ModalButton>
          </div>
          <div data-reveal="4" className="mt-[26px]">
            <TrustChips items={t.promises} />
          </div>
          {direct && (
            <>
              <p data-reveal="5" className="k-label mt-[34px] mb-3">
                {t.direct}
              </p>
              <div data-reveal="5" className="flex flex-wrap justify-center gap-2.5">
                {channels.map((d) => (
                  <a
                    key={d.label}
                    href={d.href}
                    {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    data-magnetic
                    className="k-btn k-btn-light h-[50px] px-5 text-[15px]"
                  >
                    <Icon name={d.icon} className="size-[17px]" />
                    {d.label}
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
