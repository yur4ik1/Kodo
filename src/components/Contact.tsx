import type { ReactNode } from "react";
import Icon, { type IconName } from "./Icon";
import ModalButton from "./ModalButton";
import TrustChips from "./TrustChips";
import { CONTACT, SOCIALS } from "@/lib/site";

const DIRECT: { label: string; href: string; icon: IconName; external: boolean }[] = [
  ...SOCIALS.map((s) => ({ ...s, external: true })),
  { label: "Email", href: `mailto:${CONTACT.email}`, icon: "mail", external: false },
];

const PROMISES = ["No hidden fees", "24h first reply", "50+ projects delivered"];

/* Closing CTA panel with starfield and horizon. Homepage copy by default;
   service pages and posts reuse it with their own heading. */
export default function Contact({
  id = "contact",
  eyebrow = "Get in touch",
  title = "Let’s build something that actually works",
  lead = "From $500. Turnkey design and build, or dev-only from your handoff. First reply within 24 hours, no calls required.",
  section = "contact",
  direct = true,
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  /** analytics section name for the CTAs */
  section?: string;
  /** show the "Or reach out directly" channels */
  direct?: boolean;
}) {
  return (
    <div className="px-[clamp(8px,1.4vw,18px)]">
      <section
        id={id}
        aria-labelledby={`${id}-title`}
        className="k-panel scroll-mt-3 px-[clamp(16px,4vw,48px)] pt-[clamp(88px,11vw,150px)] pb-[clamp(150px,16vw,220px)] text-center"
      >
        <canvas data-stars aria-hidden="true" className="pointer-events-none absolute inset-0 z-[-1] size-full" />
        <div aria-hidden="true" className="k-horizon top-[calc(100%_-_120px)] z-[-1] rotate-3" />
        <div
          aria-hidden="true"
          className="absolute top-[20%] right-[-4%] z-[-1] h-px w-[34%] origin-right rotate-[-24deg] bg-[linear-gradient(90deg,transparent,rgba(255,130,70,.85)_40%,transparent)] shadow-[0_0_16px_rgba(255,130,70,.5)]"
        />
        <div className="mx-auto flex max-w-[860px] flex-col items-center">
          <span data-reveal="0" className="k-eyebrow bg-haze/6">
            {eyebrow}
          </span>
          <h2
            id={`${id}-title`}
            data-reveal="1"
            className="mt-6 bg-[linear-gradient(180deg,#fffaf6_30%,#cdb6a7_120%)] bg-clip-text pb-[.06em] text-[clamp(40px,7vw,96px)] leading-none font-semibold tracking-[-0.048em] text-balance text-transparent"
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
              className="k-btn k-btn-sun k-btn-sun-glow h-14 px-[30px] text-[16px]"
            >
              Get a free audit
              <Icon name="arrow-right" className="size-4" />
            </ModalButton>
            <ModalButton magnetic track={["click_start_project", { section }]} className="k-btn k-btn-cream h-14 px-7 text-[16px]">
              Start your project
            </ModalButton>
          </div>
          <div data-reveal="4" className="mt-[26px]">
            <TrustChips items={PROMISES} />
          </div>
          {direct && (
            <>
              <p data-reveal="5" className="k-label mt-[34px] mb-3">
                Or reach out directly
              </p>
              <div data-reveal="5" className="flex flex-wrap justify-center gap-2.5">
                {DIRECT.map((d) => (
                  <a
                    key={d.label}
                    href={d.href}
                    {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    data-magnetic
                    className="k-btn k-btn-ghost h-[50px] border-haze/14 px-5 text-[15px] hover:border-haze/26"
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
