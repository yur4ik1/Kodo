import Image from "next/image";
import Icon, { type IconName } from "./Icon";
import type { Dict } from "@/i18n/en";
import { CONTACT } from "@/lib/site";

/* Icons for dict.home.studio.principles (same order) */
const PRINCIPLE_ICONS: IconName[] = ["shield-check", "gauge", "life-buoy"];

type Figure = Dict["home"]["studio"]["figure"];

const floatBadge = "absolute inline-flex h-10 items-center rounded-full px-4 text-[14px] font-semibold shadow-[0_14px_30px_-12px_rgba(16,20,40,.2)]";

/* Portrait card stack; the entrance and idle drift live in Motion.tsx (data-ab*) */
export function StudioFigure({ t }: { t: Figure }) {
  return (
    <figure data-reveal="0" className="relative mx-auto max-w-[460px] flex-[1_1_320px]">
      <div
        data-ab="back"
        aria-hidden="true"
        className="absolute inset-[4%_2%_4%_8%] rounded-[32px] bg-[linear-gradient(160deg,#8b6bff_0%,#3a17f0_50%,#1c1466_100%)] shadow-[0_30px_90px_-30px_rgba(58,23,240,.55)] transition-transform duration-700 ease-out-soft [transform:rotate(5deg)]"
      />
      <div data-parallax className="relative will-change-transform">
        <div
          data-ab="front"
          className="relative mx-[6%] aspect-[4/5] overflow-hidden rounded-[32px] border border-line/10 bg-panel shadow-[0_40px_80px_-30px_rgba(16,20,40,.35)] [transform:rotate(-2deg)]"
        >
          <Image
            data-ab="img"
            src="/team/yurii-kachan-studio.jpg"
            alt={t.alt}
            fill
            sizes="(max-width: 520px) 80vw, 400px"
            className="object-cover object-[50%_0%]"
            style={{ transform: "scale(1.14)", transformOrigin: "50% 6%" }}
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(180deg,transparent,rgba(16,20,40,.42))]" />
          <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-[20px] border border-white/70 bg-card/80 px-4 py-3 shadow-[0_10px_30px_-16px_rgba(16,20,40,.35)] backdrop-blur-[12px]">
            <div className="min-w-0">
              <p className="text-[16px] font-semibold tracking-[-0.01em]">{t.name}</p>
              <p className="mt-0.5 text-[13px] text-quiet">{t.role}</p>
            </div>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.linkedin}
              className="grid size-11 flex-none place-items-center rounded-[14px] bg-line/8 text-fg transition-colors duration-[180ms] ease-[ease] hover:bg-line/16 hover:text-fg"
            >
              <Icon name="linkedin" className="size-[18px]" />
            </a>
          </div>
        </div>
      </div>
      <span data-ab-float="0" className={`${floatBadge} top-[30%] left-[-2%] border border-line/8 bg-card text-fg [transform:rotate(-8deg)]`}>
        {t.seniorLed}
      </span>
      <span
        data-ab-float="1"
        className={`${floatBadge} top-[8%] right-[-2%] bg-ink text-on-ink [transform:rotate(7deg)]`}
      >
        {t.briefLaunch}
      </span>
      <div
        data-ab-float="2"
        className="absolute right-[-3%] bottom-[28%] flex items-center gap-3.5 rounded-[20px] border border-line/8 bg-card/88 px-[18px] py-3.5 shadow-[0_20px_50px_-20px_rgba(16,20,40,.25)] backdrop-blur-[12px]"
      >
        <span className="bg-[linear-gradient(90deg,#2f10cc,#8b6bff)] bg-clip-text text-[36px] leading-none font-semibold tracking-[-0.05em] text-transparent tabular-nums">
          <span data-count="24">24</span>h
        </span>
        <span className="max-w-[8.5rem] text-[13px] leading-[1.3] text-quiet">{t.reply}</span>
      </div>
    </figure>
  );
}

export default function Studio({ t }: { t: Dict["home"]["studio"] }) {
  return (
    <section
      id="studio"
      aria-labelledby="studio-title"
      className="mx-auto max-w-[1200px] scroll-mt-[84px] px-[clamp(16px,4vw,40px)] pt-[clamp(96px,12vw,160px)]"
    >
      <div className="flex flex-wrap items-center gap-[clamp(48px,7vw,104px)]">
        <StudioFigure t={t.figure} />

        <div className="min-w-0 flex-[1_1_400px]">
          <span data-reveal="0" className="k-eyebrow">
            {t.eyebrow}
          </span>
          <h2 id="studio-title" data-reveal="1" className="k-title mt-5 text-[clamp(32px,4.6vw,56px)]">
            {t.title}
          </h2>
          <p data-reveal="2" className="k-lead mt-5 max-w-[36rem] text-lead">
            {t.lead}
          </p>
          <ul className="mt-8 flex flex-col">
            {t.principles.map((w, i) => (
              <li key={w.title} data-reveal={i} className="flex gap-[18px] border-t border-line/8 py-5">
                <span aria-hidden="true" className="k-tile size-[46px] rounded-2xl">
                  <Icon name={PRINCIPLE_ICONS[i]} className="size-[22px]" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[clamp(18px,1.6vw,21px)] leading-[1.25] font-semibold tracking-[-0.02em]">{w.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-pretty text-muted">{w.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <figure data-reveal="3" className="mt-3 rounded-[28px] border border-line/8 bg-card/60 p-6">
            <blockquote className="text-[clamp(17px,1.6vw,20px)] leading-normal font-medium tracking-[-0.01em] text-pretty text-fg">
              {t.quote}
            </blockquote>
            <figcaption className="mt-[18px] flex flex-wrap items-center gap-3">
              <span
                aria-hidden="true"
                className="grid size-[42px] flex-none place-items-center rounded-[14px] bg-accent-soft text-[14px] font-bold text-accent-ink"
              >
                JC
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[15px] font-semibold">{t.author}</span>
                <span className="text-[13px] text-muted">{t.authorRole}</span>
              </span>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-[14px] font-semibold text-accent-ink transition-colors duration-[180ms] ease-[ease] hover:text-fg"
              >
                {t.verify}
                <Icon name="arrow-up-right" className="size-[13px]" />
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
