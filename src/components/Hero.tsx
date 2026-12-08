import type { ChromeDict, Dict } from "@/i18n/en";
import { CONTACT } from "@/lib/site";

/* Home hero: one large statement, a short lead, Telegram and work buttons */
export default function Hero({ t, cta }: { t: Dict["home"]["hero"]; cta: ChromeDict["cta"] }) {
  return (
    <section id="top" aria-labelledby="hero-title" className="k-wrap pt-[clamp(140px,22vh,240px)] pb-[clamp(96px,14vw,200px)]">
      <p data-intro="0" className="k-eyebrow">
        {t.eyebrow}
      </p>
      {/* Ukrainian lines run ~20% wider: a smaller size keeps the layout */}
      <h1
        id="hero-title"
        data-intro="1"
        className="mt-6 max-w-[15ch] text-[clamp(44px,8.4vw,136px)] leading-[.94] font-medium tracking-[-0.05em] text-balance [&:lang(uk)]:text-[clamp(38px,7vw,112px)]"
      >
        {t.title1} <span className="text-muted">{t.title2}</span>
      </h1>
      <p data-intro="2" className="k-lead mt-[clamp(24px,3vw,40px)] max-w-[38rem]">
        {t.lead}
      </p>
      <div data-intro="3" className="mt-[clamp(36px,4vw,56px)] flex flex-wrap gap-3">
        <a href={CONTACT.telegram} target="_blank" rel="noopener noreferrer" data-magnetic className="k-btn k-btn-primary h-[54px] px-[30px] text-[16px]">
          {cta.telegram}
        </a>
        <a href="#work" data-magnetic className="k-btn k-btn-ghost h-[54px] px-[30px] text-[16px]">
          {t.work}
        </a>
      </div>
      <p data-intro="3" className="mt-6 text-[15px] text-muted">
        {t.note}
      </p>
    </section>
  );
}
