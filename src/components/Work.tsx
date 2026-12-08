import Image from "next/image";
import Link from "next/link";
import type { Dict } from "@/i18n/en";

/* Images (with their own aspect ratio, so nothing is cropped) and links for
   dict.home.work.cases (same order); a case without an image shows the empty figure */
const CASES: { img?: string; ratio?: string; href?: string; story?: boolean }[] = [
  { img: "/portfolio/nject.webp", ratio: "1280/800", href: "https://nject.ai/" },
  { img: "/portfolio/simplynode-v2.webp", ratio: "1280/697", href: "https://www.simplynode.io/" },
  { img: "/portfolio/naturallinks-v1.jpg", ratio: "2880/1640", href: "https://naturallinks.net/" },
  { img: "/portfolio/soax-v3.webp", ratio: "1280/698", href: "https://soax.com/", story: true },
  { img: "/portfolio/ninjable.webp", ratio: "1920/1440", href: "https://ninjable.io/" },
];

/* "Selected work": each case gets a sticky number + title row, then the
   story beside the screenshot */
export default function Work({ t }: { t: Dict["home"]["work"] }) {
  return (
    <section id="work" aria-labelledby="work-title" className="k-wrap scroll-mt-[84px]">
      <h2 id="work-title" data-reveal="0" className="k-title mb-[clamp(40px,6vw,80px)]">
        {t.title}
      </h2>
      {t.cases.map((c, i) => {
        const m = CASES[i];
        const id = `case-${i + 1}`;
        return (
          <article key={c.title} aria-labelledby={id} className="pb-[clamp(96px,14vw,200px)]">
            <div className="sticky top-[68px] z-[2] flex items-baseline gap-[clamp(14px,2vw,28px)] border-b border-line/12 bg-canvas pt-[18px] pb-4">
              <span className="k-num">0{i + 1}</span>
              <h3 id={id} className="text-[clamp(28px,4.4vw,60px)] leading-none font-medium tracking-[-0.04em]">
                {c.title}
              </h3>
            </div>
            <div className="grid items-start gap-[clamp(40px,6vw,96px)] pt-[clamp(36px,5vw,64px)] md:grid-cols-2">
              <div className={`max-w-[560px] min-w-0 ${i % 2 ? "md:order-2" : ""}`}>
                <p data-reveal="0" className="text-[clamp(20px,2vw,26px)] leading-[1.4] tracking-[-0.015em] text-pretty">
                  {c.text}
                </p>
                {m.story && (
                  <Link href="/blog/soax-case-study" className="k-link mt-8 mr-8 inline-block text-[16px] font-medium">
                    {t.readStory} ↗
                  </Link>
                )}
                {m.href && (
                  <a href={m.href} target="_blank" rel="noopener noreferrer" className="k-link mt-8 inline-block text-[16px] font-medium">
                    {m.href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")} ↗
                  </a>
                )}
              </div>
              <figure className="m-0 min-w-0">
                <div className="k-figure aspect-[16/10]" style={m.ratio ? { aspectRatio: m.ratio } : undefined}>
                  {m.img ? (
                    <Image src={m.img} alt="" fill sizes="(max-width: 860px) 92vw, 640px" className="object-cover object-top" />
                  ) : (
                    <span aria-hidden="true" className="absolute inset-0 bg-[repeating-linear-gradient(135deg,var(--color-line)_0_1px,transparent_1px_14px)] opacity-[.08]" />
                  )}
                </div>
              </figure>
            </div>
          </article>
        );
      })}
    </section>
  );
}
