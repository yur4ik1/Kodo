import type { ReactNode } from "react";
import Blueprint, { SPLIT_NODES } from "./Blueprint";
import CodeWindow, { GlossBadge } from "./CodeWindow";
import Icon from "./Icon";
import ModalButton from "./ModalButton";
import type { Dict } from "@/i18n/en";

const depthLayer = "transition-transform duration-[600ms] ease-out-soft";

/* SimplyNode in code: one catch-all Next.js route renders every Storyblok page */
const CASE_CODE = [
  '[[kw:import]] { StoryblokStory } [[kw:from]] [[str:"@storyblok/react/rsc"]];',
  '[[kw:import]] { getStoryblokApi } [[kw:from]] [[str:"@/lib/storyblok"]];',
  "",
  "[[kw:export default async function]] [[fn:Page]]({ params }) {",
  "  [[kw:const]] { slug } = [[kw:await]] params;",
  "  [[kw:const]] { data } = [[kw:await]] [[fn:getStoryblokApi]]().[[fn:get]](",
  '    [[str:`cdn/stories/${slug.join("/")}`]],',
  '    { version: [[str:"published"]] },',
  "  );",
  "  [[kw:return]] <[[fn:StoryblokStory]] [[prop:story]]={data.story} />;",
  "}",
];

/* Glass card with one case number */
function Stat({ value, label, className = "" }: { value: ReactNode; label: string; className?: string }) {
  return (
    <div className={`k-glass rounded-[20px] px-5 py-4 ${className}`}>
      <p className="text-[clamp(26px,2.4vw,34px)] leading-none font-bold tracking-[-0.045em] text-fg tabular-nums">{value}</p>
      <p className="mt-1.5 text-[13px] text-muted">{label}</p>
    </div>
  );
}

/* Home hero in the brand-reference layout: the SimplyNode code window on
   the left (text first on phones), the pitch on the right. */
export default function Hero({ t }: { t: Dict["home"]["hero"] }) {
  const stack = t.stack.split("·").map((s) => s.trim());
  return (
    <div className="p-[clamp(8px,1.4vw,18px)]">
      <section
        id="top"
        aria-labelledby="hero-title"
        className="k-panel px-[clamp(16px,4vw,56px)] pt-[clamp(112px,13vw,160px)] pb-[clamp(56px,7vw,104px)]"
      >
        <Blueprint nodes={SPLIT_NODES} />

        <div className="mx-auto grid max-w-[1240px] items-center gap-x-[clamp(32px,5vw,88px)] gap-y-16 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)]">
          <div className="min-w-0 lg:order-2">
            <p data-intro="0" className="k-eyebrow">
              {t.badge}
            </p>

            {/* Ukrainian lines run ~20% wider: a smaller size keeps each line whole */}
            <h1
              id="hero-title"
              data-intro="1"
              className="mt-6 text-[clamp(40px,5vw,74px)] leading-[.98] font-bold tracking-[-0.05em] [&:lang(uk)]:text-[clamp(32px,4.1vw,60px)]"
            >
              <span className="k-text-ink block">{t.title1}</span>
              <span className="k-text-accent block pb-[.08em]">{t.title2}</span>
            </h1>

            <p data-intro="1" className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[clamp(18px,1.7vw,24px)] font-medium tracking-[-0.02em] text-dim">
              {stack.map((s, i) => (
                <span key={s} className="inline-flex items-center gap-4">
                  {i > 0 && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
                  {s}
                </span>
              ))}
            </p>

            <p data-intro="2" className="mt-6 max-w-[34rem] text-[clamp(16px,1.4vw,18px)] leading-[1.6] text-pretty text-lead">
              {t.lead}
            </p>

            <div data-intro="3" className="mt-8 flex flex-wrap gap-3">
              <ModalButton
                magnetic
                track={["click_start_project", { section: "hero" }]}
                className="k-btn k-btn-primary k-btn-glow h-14 px-[30px] text-[16px]"
              >
                {t.start}
                <Icon name="arrow-right" className="size-4" />
              </ModalButton>
              <a href="#work" data-magnetic className="k-btn k-btn-ghost h-14 px-7 text-[16px]">
                {t.work}
              </a>
            </div>
            <p data-intro="3" className="mt-6 flex items-start gap-2 text-[14px] leading-[1.5] text-muted">
              <Icon name="shield-check" className="mt-px size-[15px] flex-none text-accent-ink" />
              {t.note}
            </p>
          </div>

          <div data-intro="4" className="min-w-0 lg:order-1">
            <div className="relative mx-auto max-w-[620px] lg:mx-0 lg:mt-6">
              <div aria-hidden="true" className="k-bloom inset-[-6%_-12%_-16%_-4%]" />

              <div data-depth="0.6" className={`${depthLayer} lg:ml-[8%]`}>
                <div className="lg:origin-[60%_50%] lg:[transform:perspective(1800px)_rotateY(14deg)_rotateX(5deg)_rotateZ(-2deg)]">
                  <CodeWindow
                    file="page.tsx"
                    lang="ts"
                    path={["app", "[...slug]", "page.tsx"]}
                    lines={CASE_CODE}
                    highlight={10}
                    output={t.points}
                    status={
                      <span className="inline-flex items-center gap-1.5">
                        <Icon name="check" className="size-3" />
                        {t.score}
                      </span>
                    }
                  />
                </div>
              </div>

              <div data-depth="1.3" className={`${depthLayer} absolute top-[40%] right-[-10px] lg:right-[-34px]`}>
                <GlossBadge icon="code" className="size-16 lg:size-[84px]" />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 lg:contents">
                <div data-depth="1.1" className={`${depthLayer} lg:absolute lg:-top-9 lg:right-[-6%]`}>
                  <Stat value={<>~<span data-count="700">700</span></>} label={t.statPages} />
                </div>
                <div data-depth="1.5" className={`${depthLayer} lg:absolute lg:top-[50%] lg:left-[-5%]`}>
                  <Stat
                    value={
                      <>
                        <span className="text-[#9aa0b8]">37</span>→
                        <span className="text-[#15904f]">
                          <span data-count="90">90</span>+
                        </span>
                      </>
                    }
                    label={t.statSpeed}
                  />
                </div>
              </div>
            </div>

            <div className="mt-7 lg:mt-10">
              <p className="k-label flex items-center gap-2">
                <span aria-hidden="true" className="size-[7px] rounded-[2px] bg-accent" />
                {t.featured} · SimplyNode
              </p>
              <p className="mt-2 max-w-[30rem] text-[14px] leading-[1.55] text-pretty text-lead">{t.caseText}</p>
              <a
                href="#case-simplynode"
                className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-accent-ink transition-colors duration-[180ms] ease-[ease] hover:text-fg"
              >
                {t.viewCase}
                <Icon name="arrow-down" className="size-[15px]" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
