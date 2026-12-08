import Link from "next/link";
import Icon from "./Icon";
import { localePath, type Locale } from "@/i18n/config";
import type { ChromeDict, Dict } from "@/i18n/en";
import { CONTACT } from "@/lib/site";

/* Where each item of dict.home.services.items leads (same order); null = Telegram */
const LINKS: (string | null)[] = ["/ai-development", "/ai-development", "/react-development", "/mobile-app-development", "/webflow-development", null];

/* "What I build": numbered items under a hairline, three to a row */
export default function Services({ t, cta, locale }: { t: Dict["home"]["services"]; cta: ChromeDict["cta"]; locale: Locale }) {
  return (
    <section id="services" aria-labelledby="services-title" className="k-wrap scroll-mt-[84px] pb-[clamp(120px,18vw,240px)]">
      <h2 id="services-title" data-reveal="0" className="k-title mb-[clamp(48px,6vw,88px)]">
        {t.title}
      </h2>
      <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-[clamp(40px,5vw,72px)] gap-y-[clamp(56px,6vw,88px)]">
        {t.items.map((c, i) => {
          const path = LINKS[i];
          return (
            <li key={c.title} data-reveal={i % 3} className="flex flex-col border-t border-line pt-6">
              <span className="k-num">0{i + 1}</span>
              <h3 className="mt-[18px] text-[clamp(22px,2vw,28px)] leading-[1.2] font-medium tracking-[-0.03em]">{c.title}</h3>
              <p className="mt-3.5 flex-1 text-[16px] leading-[1.6] text-pretty text-muted">{c.desc}</p>
              {path ? (
                <Link href={localePath(locale, path)} aria-label={c.title} className="k-link mt-6 inline-flex items-center self-start text-[15px] font-medium">
                  <Icon name="arrow-right" className="size-4" />
                </Link>
              ) : (
                <a href={CONTACT.telegram} target="_blank" rel="noopener noreferrer" className="k-link mt-6 inline-flex items-center gap-1.5 self-start text-[15px] font-medium">
                  {cta.telegram}
                  <Icon name="arrow-up-right" className="size-[14px]" />
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
