import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import BrowserBar from "./BrowserBar";
import Icon from "./Icon";
import ModalButton from "./ModalButton";
import SectionHead from "./SectionHead";
import type { Dict } from "@/i18n/en";

type Stat = { value: ReactNode; label: string };

const statValue = "text-[clamp(38px,4.4vw,56px)] leading-none font-semibold tracking-[-0.05em] text-fg tabular-nums";

function Stats({ items }: { items: Stat[] }) {
  return (
    <div className="mt-7 flex flex-wrap gap-x-[clamp(28px,4vw,48px)] gap-y-5">
      {items.map((s) => (
        <div key={s.label}>
          <p className={statValue}>{s.value}</p>
          <p className="mt-2 text-[13px] text-muted">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

/* Large screenshot in a dark window beside a case study; drifts with scroll (data-parallax) */
function CaseShot({ href, domain, src }: { href: string; domain: string; src: string }) {
  return (
    <div className="min-w-0 flex-[1.25_1_380px]">
      <div data-parallax className="relative will-change-transform">
        <div aria-hidden="true" className="k-bloom inset-[10%_-5%_-10%_-5%] opacity-70" />
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="block overflow-hidden rounded-[22px] border border-[#2a2f57] bg-[#14182c] shadow-[0_40px_80px_-36px_rgba(52,28,164,.5)]"
        >
          <BrowserBar label={domain} size="lg" external />
          <div className="relative aspect-[16/11] overflow-hidden">
            <Image
              src={src}
              alt=""
              fill
              sizes="(max-width: 860px) 92vw, 600px"
              className="object-cover object-top transition-transform duration-[900ms] ease-out-soft hover:scale-[1.03]"
            />
          </div>
        </a>
      </div>
    </div>
  );
}

const badge = "inline-flex min-h-[30px] items-center rounded-full px-3 py-1 text-[13px]";
const primaryAction = "k-btn k-btn-primary h-[50px] px-[22px] text-[15px]";
const secondaryAction = "k-btn k-btn-outline h-[50px] px-5 text-[15px]";

/* Language-neutral part of the project cards; text from dict.home.work.projects (same order) */
const PROJECTS = [
  { title: "Ninjable", domain: "ninjable.io", url: "https://ninjable.io/", img: "/portfolio/ninjable.webp" },
  { title: "TIA", domain: "tia.gr", url: "https://tia.gr/", img: "/portfolio/tia.webp" },
];

export default function Work({ t }: { t: Dict["home"]["work"] }) {
  const sn = t.simplynode;
  const sx = t.soax;
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-[1200px] scroll-mt-[84px] px-[clamp(16px,4vw,40px)] pt-[clamp(96px,12vw,160px)]"
    >
      <SectionHead id="work-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} leadClassName="max-w-[36rem]" />

      <article
        id="case-simplynode"
        aria-labelledby="sn-title"
        data-spot
        data-reveal="0"
        className="k-card-feature relative isolate scroll-mt-[84px] overflow-hidden rounded-[clamp(26px,3vw,36px)] p-[clamp(20px,3.4vw,48px)]"
      >
        <div className="flex flex-wrap items-center gap-[clamp(28px,4vw,56px)]">
          <div className="min-w-0 flex-[1_1_320px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className={`${badge} border border-line/8 bg-card/80 font-medium text-soft`}>{sn.badge}</span>
              <span className={`${badge} bg-accent font-semibold text-on-accent`}>{sn.stack}</span>
            </div>
            <h3 id="sn-title" className="mt-[22px] text-[clamp(34px,4.6vw,58px)] leading-none font-semibold tracking-[-0.042em] text-fg">
              SimplyNode
            </h3>
            <p className="mt-3 text-[clamp(19px,1.9vw,24px)] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-fg">
              {sn.subtitle}
            </p>
            <p className="mt-3.5 max-w-[34rem] text-[clamp(15px,1.3vw,17px)] leading-[1.6] text-pretty text-lead">
              {sn.text}
            </p>
            <Stats
              items={[
                { value: <>~<span data-count="700">700</span></>, label: sn.stats[0] },
                { value: <><span data-count="90">90</span>+</>, label: sn.stats[1] },
                { value: <span data-count="163">163</span>, label: sn.stats[2] },
              ]}
            />
            <div className="mt-[26px] flex flex-wrap items-center gap-x-[22px] gap-y-2.5 rounded-[20px] border border-line/8 bg-card/75 px-[18px] py-3.5 text-[13.5px] text-quiet tabular-nums">
              <span className="inline-flex items-center gap-2 font-semibold text-fg">
                <span aria-hidden="true" className="size-2 rounded-full bg-[#1f9d55] shadow-[0_0_0_3px_rgba(31,157,85,.18)]" />
                {sn.vitals}
              </span>
              <span>
                LCP <strong className="font-semibold text-fg">2 s</strong>
              </span>
              <span>
                INP <strong className="font-semibold text-fg">195 ms</strong>
              </span>
              <span>
                CLS <strong className="font-semibold text-fg">0</strong>
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href="https://www.simplynode.io/" target="_blank" rel="noopener noreferrer" data-magnetic className={primaryAction}>
                {sn.visit}
                <Icon name="arrow-up-right" className="size-[15px]" />
              </a>
              <ModalButton
                projectType="Multi-page site"
                track={["click_start_project", { section: "case_simplynode" }]}
                className={secondaryAction}
              >
                {sn.similar}
              </ModalButton>
            </div>
          </div>
          <CaseShot href="https://www.simplynode.io/" domain="simplynode.io" src="/portfolio/simplynode.png" />
        </div>
      </article>

      <article
        id="case-soax"
        aria-labelledby="soax-title"
        data-spot
        data-reveal="0"
        className="k-card relative isolate mt-4 scroll-mt-[84px] overflow-hidden rounded-[clamp(26px,3vw,36px)] p-[clamp(20px,3.4vw,48px)] [--spot-size:640px] [--spot:rgba(58,23,240,.08)]"
      >
        <div className="flex flex-wrap items-center gap-[clamp(28px,4vw,56px)]">
          <div className="min-w-0 flex-[1_1_320px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className={`${badge} bg-line/5 font-medium text-soft`}>{sx.badge}</span>
              <span className={`${badge} bg-accent font-semibold text-on-accent`}>{sx.stack}</span>
            </div>
            <h3 id="soax-title" className="mt-[22px] text-[clamp(34px,4.6vw,58px)] leading-none font-semibold tracking-[-0.042em] text-fg">
              SOAX
            </h3>
            <p className="mt-3 text-[clamp(19px,1.9vw,24px)] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-fg">
              {sx.subtitle}
            </p>
            <p className="mt-3.5 max-w-[34rem] text-[clamp(15px,1.3vw,17px)] leading-[1.6] text-pretty text-lead">
              {sx.text}
            </p>
            <div className="mt-[30px] flex flex-wrap gap-2.5">
              <Link href="/blog/soax-case-study" data-magnetic className={primaryAction}>
                {sx.read}
                <Icon name="arrow-up-right" className="size-[15px]" />
              </Link>
              <ModalButton
                projectType="Custom project"
                track={["click_start_project", { section: "case_soax" }]}
                className={secondaryAction}
              >
                {sx.similar}
              </ModalButton>
            </div>
          </div>
          <CaseShot href="https://soax.com/" domain="soax.com" src="/portfolio/soax.webp" />
        </div>
      </article>

      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] gap-4 nav:grid-cols-2">
        {PROJECTS.map((p, i) => {
          const c = t.projects[i];
          return (
            <article key={p.title} data-spot data-reveal={i % 2} aria-labelledby={`proj-${i + 1}`} className="k-card flex flex-col p-3">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden="true"
                className="block overflow-hidden rounded-[22px] border border-[#2a2f57] bg-[#14182c]"
              >
                <BrowserBar label={p.domain} />
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={p.img}
                    alt=""
                    fill
                    sizes="(max-width: 780px) 92vw, 560px"
                    className="object-cover object-top transition-transform duration-[900ms] ease-out-soft hover:scale-[1.03]"
                  />
                </div>
              </a>
              <div className="flex flex-1 flex-col gap-3.5 px-2.5 pt-[18px] pb-2.5">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-[42px] flex-none place-items-center rounded-[14px] bg-ink text-[17px] font-bold tracking-[-0.03em] text-on-ink"
                  >
                    {p.title.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 id={`proj-${i + 1}`} className="text-[21px] font-semibold tracking-[-0.025em]">
                      {p.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-muted">{c.tags}</p>
                  </div>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.visit} ${p.title} ${t.newTab}`}
                    className="grid size-11 flex-none place-items-center rounded-full border border-line/14 text-fg transition-colors duration-[180ms] ease-[ease] hover:border-accent hover:bg-accent hover:text-on-accent"
                  >
                    <Icon name="arrow-up-right" className="size-4" />
                  </a>
                </div>
                <p className="text-[15px] leading-[1.55] text-pretty text-quiet">{c.desc}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5">
                  {c.hl.map((h) => (
                    <li key={h} className="k-chip">
                      <span aria-hidden="true" className="size-[5px] rounded-[1.5px] bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
        <div
          data-spot
          data-reveal="1"
          className="col-span-full flex min-h-[320px] flex-col items-start justify-center gap-4 rounded-[32px] border border-[rgba(58,23,240,.22)] p-[clamp(28px,3vw,44px)]"
          style={{
            background:
              "radial-gradient(520px circle at var(--mx,-999px) var(--my,-999px),rgba(58,23,240,.12),transparent 42%),radial-gradient(60% 80% at 100% 0%,rgba(152,124,245,.18),transparent 70%),linear-gradient(180deg,rgba(58,23,240,.1) 0%,rgba(58,23,240,.02) 100%),linear-gradient(180deg,rgba(255,255,255,.72) 0%,rgba(255,255,255,.4) 100%)",
          }}
        >
          <span className="k-label">{t.cta.label}</span>
          <h3 className="text-[clamp(30px,3.4vw,44px)] leading-[1.02] font-semibold tracking-[-0.04em]">{t.cta.title}</h3>
          <p className="max-w-[26rem] text-[15px] leading-[1.55] text-pretty text-muted">{t.cta.text}</p>
          <ModalButton
            magnetic
            track={["click_start_project", { section: "after_projects" }]}
            className="k-btn k-btn-primary mt-1.5 h-[50px] px-[22px] text-[15px]"
          >
            {t.cta.button}
            <Icon name="arrow-right" className="size-[15px]" />
          </ModalButton>
        </div>
      </div>
    </section>
  );
}
