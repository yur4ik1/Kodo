import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import type { Dict } from "@/i18n/en";
import { CONTACT } from "@/lib/site";

/* Founder portrait */
export function StudioFigure({ alt }: { alt: string }) {
  return (
    <figure data-reveal="0" className="m-0 max-w-[460px] min-w-0 flex-[1_1_300px]">
      <div className="k-figure aspect-[4/5]">
        <Image src="/team/yurii-kachan-studio.jpg" alt={alt} fill sizes="(max-width: 520px) 92vw, 460px" className="object-cover object-[50%_20%]" />
      </div>
    </figure>
  );
}

/* "Who you'll work with" + the testimonial */
export default function Studio({ t, q, aboutHref }: { t: Dict["home"]["about"]; q: Dict["home"]["testimonial"]; aboutHref: string }) {
  return (
    <section id="about" aria-labelledby="about-title" className="k-wrap scroll-mt-[84px] pb-[clamp(120px,18vw,240px)]">
      <div className="flex flex-wrap items-start gap-[clamp(48px,7vw,112px)]">
        <StudioFigure alt={t.photoAlt} />
        <div className="min-w-0 flex-[1_1_420px]">
          <h2 id="about-title" data-reveal="0" className="k-title text-[clamp(34px,4.8vw,64px)]">
            {t.title}
          </h2>
          {t.text.map((p, i) => (
            <p key={i} data-reveal={i + 1} className="k-lead mt-6 max-w-[36rem] text-dim">
              {p}
            </p>
          ))}
          <Link href={aboutHref} className="k-link mt-8 inline-flex items-center gap-1.5 text-[16px] font-medium">
            {t.more}
            <Icon name="arrow-right" className="size-4" />
          </Link>
          <figure data-reveal="3" className="m-0 mt-14 border-t border-line/12 pt-8">
            <blockquote className="text-[clamp(20px,2vw,26px)] leading-[1.4] tracking-[-0.015em] text-pretty">{q.quote}</blockquote>
            <figcaption className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-1 text-[15px]">
              <span>
                <span className="font-medium">{q.author}</span>
                <span className="text-muted"> · {q.role}</span>
              </span>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="k-link font-medium">
                {q.verify} ↗
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
