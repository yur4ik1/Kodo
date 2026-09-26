import Image from "next/image";
import Icon, { type IconName } from "./Icon";
import { CONTACT } from "@/lib/site";

const PRINCIPLES: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "shield-check",
    title: "Scope you can trust",
    text: "Every engagement starts with a written plan: what we build, what success looks like, and how many revision rounds you get. No mystery line items.",
  },
  {
    icon: "gauge",
    title: "Speed without corner-cutting",
    text: "We optimize for fast launches and Core Web Vitals. Performance, accessibility and maintainable code are the default, not upsells.",
  },
  {
    icon: "life-buoy",
    title: "After launch",
    text: "Packages include post-launch support windows. Need a longer partnership? We do retainers when it makes sense for both sides.",
  },
];

const floatBadge = "absolute inline-flex h-10 items-center rounded-full px-4 text-[14px] font-semibold shadow-[0_14px_30px_-12px_rgba(0,0,0,.6)]";

/* Portrait card stack; the entrance and idle drift live in Motion.tsx (data-ab*) */
export function StudioFigure() {
  return (
    <figure data-reveal="0" className="relative mx-auto max-w-[460px] flex-[1_1_320px]">
      <div
        data-ab="back"
        aria-hidden="true"
        className="absolute inset-[4%_2%_4%_8%] rounded-[32px] bg-[linear-gradient(160deg,#e0632f_0%,#a8441f_45%,#3a1d12_100%)] shadow-[0_30px_90px_-30px_rgba(255,106,43,.6)] transition-transform duration-700 ease-out-soft [transform:rotate(5deg)]"
      />
      <div data-parallax className="relative will-change-transform">
        <div
          data-ab="front"
          className="relative mx-[6%] aspect-[4/5] overflow-hidden rounded-[32px] border border-haze/12 bg-panel shadow-[0_40px_80px_-30px_rgba(0,0,0,.85)] [transform:rotate(-2deg)]"
        >
          <Image
            data-ab="img"
            src="/team/yurii-kachan.jpg"
            alt="Yurii Kachan, lead at Kodo"
            fill
            sizes="(max-width: 520px) 80vw, 400px"
            className="object-cover object-[50%_0%]"
            style={{ transform: "scale(1.14)", transformOrigin: "50% 6%" }}
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(180deg,transparent,rgba(18,13,11,.88))]" />
          <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-[20px] border border-haze/12 bg-panel/62 px-4 py-3 backdrop-blur-[12px]">
            <div className="min-w-0">
              <p className="text-[16px] font-semibold tracking-[-0.01em]">Yurii Kachan</p>
              <p className="mt-0.5 text-[13px] text-quiet">Lead, Kodo</p>
            </div>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Yurii Kachan on LinkedIn"
              className="grid size-11 flex-none place-items-center rounded-[14px] bg-haze/8 text-cream transition-colors duration-[180ms] ease-[ease] hover:bg-haze/16 hover:text-white"
            >
              <Icon name="linkedin" className="size-[18px]" />
            </a>
          </div>
        </div>
      </div>
      <span data-ab-float="0" className={`${floatBadge} top-[30%] left-[-2%] bg-cream text-ink [transform:rotate(-8deg)]`}>
        Senior-led
      </span>
      <span
        data-ab-float="1"
        className={`${floatBadge} top-[8%] right-[-2%] border border-haze/16 bg-[rgba(40,28,23,.92)] text-cream [transform:rotate(7deg)]`}
      >
        Brief → launch
      </span>
      <div
        data-ab-float="2"
        className="absolute right-[-3%] bottom-[28%] flex items-center gap-3.5 rounded-[20px] border border-haze/12 bg-panel/84 px-[18px] py-3.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,.8)] backdrop-blur-[12px]"
      >
        <span className="bg-[linear-gradient(90deg,#ff7a3d,#ffd35a)] bg-clip-text text-[36px] leading-none font-semibold tracking-[-0.05em] text-transparent tabular-nums">
          <span data-count="24">24</span>h
        </span>
        <span className="max-w-[8.5rem] text-[13px] leading-[1.3] text-quiet">first reply on business days</span>
      </div>
    </figure>
  );
}

export default function Studio() {
  return (
    <section
      id="studio"
      aria-labelledby="studio-title"
      className="mx-auto max-w-[1200px] scroll-mt-[84px] px-[clamp(16px,4vw,40px)] pt-[clamp(96px,12vw,160px)]"
    >
      <div className="flex flex-wrap items-center gap-[clamp(48px,7vw,104px)]">
        <StudioFigure />

        <div className="min-w-0 flex-[1_1_400px]">
          <span data-reveal="0" className="k-eyebrow">
            Who you work with
          </span>
          <h2 id="studio-title" data-reveal="1" className="k-title mt-5 text-[clamp(32px,4.6vw,56px)]">
            Pretty is easy. Fast, measurable and maintainable is the job.
          </h2>
          <p data-reveal="2" className="k-lead mt-5 max-w-[36rem] text-lead">
            Small by design: you talk to the same person from brief through launch. We treat UX, performance and conversion
            as one system, not three handoffs. If it wins in Figma but fails Lighthouse or edits, we’re not done.
          </p>
          <ul className="mt-8 flex flex-col">
            {PRINCIPLES.map((w, i) => (
              <li key={w.title} data-reveal={i} className="flex gap-[18px] border-t border-haze/8 py-5">
                <span aria-hidden="true" className="k-tile size-[46px] rounded-2xl">
                  <Icon name={w.icon} className="size-[22px]" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[clamp(18px,1.6vw,21px)] leading-[1.25] font-semibold tracking-[-0.02em]">{w.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-pretty text-muted">{w.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <figure data-reveal="3" className="mt-3 rounded-[28px] border border-haze/9 bg-white/3 p-6">
            <blockquote className="text-[clamp(17px,1.6vw,20px)] leading-normal font-medium tracking-[-0.01em] text-pretty text-cream">
              “One of the most skilled and reliable developers I’ve worked with. He never once said something wasn’t possible
              without fully exploring all options.”
            </blockquote>
            <figcaption className="mt-[18px] flex flex-wrap items-center gap-3">
              <span
                aria-hidden="true"
                className="grid size-[42px] flex-none place-items-center rounded-[14px] bg-[rgba(255,130,70,.16)] text-[14px] font-bold text-peach"
              >
                JC
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[15px] font-semibold">Jake Cornish</span>
                <span className="text-[13px] text-muted">CIM Qualified Marketing Specialist, B2B Tech SaaS</span>
              </span>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-[14px] font-semibold text-peach transition-colors duration-[180ms] ease-[ease] hover:text-white"
              >
                Verify on LinkedIn
                <Icon name="arrow-up-right" className="size-[13px]" />
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
