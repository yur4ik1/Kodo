import Image from "next/image";
import BrowserBar from "./BrowserBar";
import Icon, { type IconName } from "./Icon";
import ModalButton from "./ModalButton";
import type { Dict } from "@/i18n/en";

const depthLayer = "transition-transform duration-[600ms] ease-out-soft";

/* Tilted screenshot cards flanking the featured case */
function ShotCard({ src, domain, title, tag }: { src: string; domain: string; title: string; tag: string }) {
  return (
    <div className="rounded-3xl border border-haze/10 bg-[linear-gradient(180deg,#3a2a23_0%,#221915_100%)] p-2 shadow-[0_30px_70px_-30px_rgba(0,0,0,.85),inset_0_1px_0_rgba(255,236,220,.06)]">
      <div className="overflow-hidden rounded-[18px] border border-haze/6 bg-canvas">
        <BrowserBar label={domain} size="sm" />
        <Image src={src} alt="" width={1920} height={1440} sizes="330px" className="block aspect-[16/10] w-full object-cover object-top" />
      </div>
      <div className="flex items-center justify-between gap-2.5 px-2 pt-3 pb-1.5">
        <span className="text-[15px] font-semibold">{title}</span>
        <span className="inline-flex h-6 items-center rounded-full bg-haze/7 px-2.5 text-[11px] font-medium text-dim">{tag}</span>
      </div>
    </div>
  );
}

/* Floating tech chips (desktop only) */
const CHIPS: { label: string; icon: IconName; depth: string; pos: string; tone: string }[] = [
  {
    label: "Webflow",
    icon: "webflow",
    depth: "1.4",
    pos: "top-[2%] left-[10%]",
    tone: "rotate-[-10deg] bg-cream text-ink [&>svg]:text-[#4353ff]",
  },
  {
    label: "HubSpot",
    icon: "hubspot",
    depth: "1.2",
    pos: "top-[60%] right-[7%]",
    tone: "rotate-[9deg] bg-cream text-ink [&>svg]:text-[#ff7a59]",
  },
  {
    label: "Next.js",
    icon: "atom",
    depth: "1.6",
    pos: "top-[64%] left-[14%]",
    tone: "rotate-[5deg] border border-haze/16 bg-[rgba(40,28,23,.92)] text-cream [&>svg]:text-peach",
  },
];

export default function Hero({ t }: { t: Dict["home"]["hero"] }) {
  return (
    <div className="p-[clamp(8px,1.4vw,18px)]">
      <section
        id="top"
        aria-labelledby="hero-title"
        className="k-panel px-[clamp(16px,4vw,48px)] pt-[clamp(124px,15vw,176px)]"
      >
        <canvas data-stars aria-hidden="true" className="pointer-events-none absolute inset-0 z-[-1] size-full" />
        <div
          aria-hidden="true"
          className="absolute top-[16%] left-[-4%] z-[-1] h-px w-[36%] origin-left rotate-[22deg] bg-[linear-gradient(90deg,transparent,rgba(255,130,70,.9)_65%,transparent)] shadow-[0_0_16px_rgba(255,130,70,.55)]"
        />
        <div
          aria-hidden="true"
          className="absolute top-[9%] right-[-6%] z-[-1] h-px w-[28%] origin-right rotate-[-18deg] bg-[linear-gradient(90deg,transparent,rgba(255,190,150,.5)_40%,transparent)]"
        />

        <div className="mx-auto flex max-w-[980px] flex-col items-center text-center">
          <div
            data-intro="0"
            className="inline-flex min-h-10 flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 rounded-full border border-haze/10 bg-haze/6 py-1.5 pr-4 pl-3.5 text-[14px] font-medium text-soft"
          >
            <span aria-hidden="true" className="k-pulse size-2 rounded-full bg-ember" />
            <span className="font-semibold">{t.badge}</span>
            <span className="text-muted">{t.stack}</span>
          </div>

          {/* Ukrainian lines run ~20% wider: a smaller size keeps the title on two lines, as in English */}
          <h1
            id="hero-title"
            data-intro="1"
            className="mt-7 text-[clamp(44px,8vw,112px)] leading-[.98] font-semibold tracking-[-0.048em] text-balance [&:lang(uk)]:text-[clamp(34px,6.6vw,92px)]"
          >
            <span className="k-text-sheen block">{t.title1}</span>
            <span className="k-text-fire block pb-[.08em]">{t.title2}</span>
          </h1>

          <p data-intro="2" className="mt-[22px] max-w-[40rem] text-[clamp(16px,1.5vw,19px)] leading-[1.6] text-pretty text-lead">
            {t.lead}
          </p>

          <div data-intro="3" className="mt-9 flex flex-wrap justify-center gap-3">
            <ModalButton
              magnetic
              track={["click_start_project", { section: "hero" }]}
              className="k-btn k-btn-sun k-btn-sun-glow h-14 px-[30px] text-[16px]"
            >
              {t.start}
              <Icon name="arrow-right" className="size-4" />
            </ModalButton>
            <a href="#work" data-magnetic className="k-btn k-btn-ghost h-14 px-7 text-[16px]">
              {t.work}
            </a>
          </div>
          <p data-intro="3" className="mt-[22px] inline-flex items-center gap-2 text-[14px] text-muted">
            <Icon name="shield-check" className="size-[15px] flex-none text-apricot" />
            {t.note}
          </p>
        </div>

        <div data-intro="4" className="relative mt-[clamp(48px,7vw,88px)]">
          {/* Horizon spans the whole panel: outside the stage, whose mask would crop it to the 1040px column */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 mask-[linear-gradient(to_bottom,#000_64%,transparent_100%)]"
          >
            <div className="k-horizon top-[30%] rotate-[-4deg]" />
            <div className="absolute top-[calc(30%_-_240px)] left-1/2 -ml-[600px] h-[280px] w-[1200px] bg-[radial-gradient(50%_100%_at_50%_100%,rgba(255,106,43,.3),transparent_70%)]" />
          </div>

          <div className="relative mx-auto min-h-[clamp(500px,56vw,580px)] w-full max-w-[1040px] pb-2 mask-[linear-gradient(to_bottom,#000_64%,transparent_100%)]">
            <div aria-hidden="true" className="absolute top-[15%] left-0 z-[1] w-[min(330px,58%)]">
              <div data-depth="0.5" className={depthLayer}>
                <div className="origin-top-right rotate-[-8deg]">
                  <ShotCard src="/portfolio/pcp.webp" domain="prompt-copilot.ai" title="Prompt Copilot" tag={t.shotTags[0]} />
                </div>
              </div>
            </div>

            <div aria-hidden="true" className="absolute top-[9%] right-0 z-[1] w-[min(330px,58%)]">
              <div data-depth="0.7" className={depthLayer}>
                <div className="origin-top-left rotate-[7deg]">
                  <ShotCard src="/portfolio/ninjable.webp" domain="ninjable.io" title="Ninjable" tag={t.shotTags[1]} />
                </div>
              </div>
            </div>

            {/* In flow: a taller card (longer copy, narrow phones) grows the stage instead of spilling past the panel */}
            <div className="relative z-[3] mx-auto w-[min(372px,84%)]">
              <div data-depth="1" className={depthLayer}>
                <div className="rounded-[28px] border border-[rgba(255,176,128,.35)] bg-[linear-gradient(172deg,#dc6431_0%,#b64b22_28%,#6a3120_58%,#291c17_100%)] p-[22px] text-left shadow-[0_44px_100px_-34px_rgba(0,0,0,.85),0_0_60px_-20px_rgba(255,106,43,.55),inset_0_1px_0_rgba(255,255,255,.3)]">
                  <div className="flex items-center justify-between gap-2.5">
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#ffe9dc]">
                      <span aria-hidden="true" className="size-[7px] rounded-[2px] bg-sun" />
                      {t.featured}
                    </span>
                    <span className="inline-flex h-6 items-center rounded-full bg-sun px-2.5 text-[11px] font-semibold text-ink">
                      {t.score}
                    </span>
                  </div>
                  <p className="mt-[18px] text-[32px] leading-[1.02] font-semibold tracking-[-0.04em] text-white">SimplyNode</p>
                  <p className="mt-2 text-[14px] leading-[1.45] text-[rgba(255,241,232,.9)]">{t.caseText}</p>
                  <div className="mt-5 flex gap-7">
                    <div>
                      <p className="text-[32px] leading-none font-semibold tracking-[-0.045em] tabular-nums">
                        ~<span data-count="700">700</span>
                      </p>
                      <p className="mt-1.5 text-[12px] text-[rgba(255,236,226,.82)]">{t.statPages}</p>
                    </div>
                    <div>
                      <p className="text-[32px] leading-none font-semibold tracking-[-0.045em] tabular-nums">
                        37→<span data-count="90">90</span>+
                      </p>
                      <p className="mt-1.5 text-[12px] text-[rgba(255,236,226,.82)]">{t.statSpeed}</p>
                    </div>
                  </div>
                  <a
                    href="#case-simplynode"
                    className="mt-5 flex h-[46px] items-center justify-center gap-2 rounded-full bg-cream text-[15px] font-semibold text-ink transition-colors duration-[180ms] ease-[ease] hover:bg-white"
                  >
                    {t.viewCase}
                    <Icon name="arrow-down" className="size-[15px]" />
                  </a>
                  <ul className="mt-[18px] flex flex-col gap-2.5 border-t border-haze/14 pt-4 text-[13px] leading-[1.4] text-[rgba(255,241,232,.92)]">
                    {t.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-[5px] h-[5px] w-[9px] flex-none -rotate-45 border-b-[1.6px] border-l-[1.6px] border-sun"
                        />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {CHIPS.map((c) => (
              <div
                key={c.label}
                aria-hidden="true"
                data-depth={c.depth}
                className={`absolute z-[4] hidden nav:block ${c.pos} ${depthLayer}`}
              >
                <span
                  className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold shadow-[0_14px_30px_-12px_rgba(0,0,0,.6)] ${c.tone}`}
                >
                  <Icon name={c.icon} className="size-4" />
                  {c.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
