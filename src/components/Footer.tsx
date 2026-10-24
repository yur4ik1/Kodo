"use client";

import Link from "next/link";
import Icon from "./Icon";
import LangSwitch from "./LangSwitch";
import { useLocale } from "./LocaleProvider";
import Logo from "./Logo";
import { useSectionNav } from "@/hooks/useSectionNav";
import { localePath } from "@/i18n/config";
import { SOCIALS } from "@/lib/site";

const link = "inline-flex min-h-9 items-center transition-colors duration-[180ms] ease-[ease] hover:text-fg";

export default function Footer() {
  const { locale, t } = useLocale();
  const { isHome, home, href, onClick } = useSectionNav();
  const f = t.footer;

  const sections = [
    { hash: "#services", label: t.nav.services },
    { hash: "#work", label: t.nav.work },
    { hash: "#process", label: t.nav.process },
    { hash: "#faq", label: t.nav.faq },
    { hash: "#contact", label: t.nav.contact },
  ];
  const pages = [
    { href: localePath(locale, "/about"), label: f.links.about },
    { href: localePath(locale, "/webflow-development"), label: f.links.webflow },
    { href: localePath(locale, "/react-development"), label: f.links.react },
    { href: localePath(locale, "/hubspot-development"), label: f.links.hubspot },
    { href: "/blog", label: f.links.blog },
    { href: localePath(locale, "/privacy"), label: f.links.privacy },
  ];

  return (
    <footer className="p-[clamp(8px,1.4vw,18px)]">
      <div className="k-dark mx-auto max-w-[1240px] rounded-[clamp(26px,4vw,40px)] border border-line/6 bg-panel bg-[radial-gradient(70%_60%_at_50%_0%,rgba(139,107,255,.14),transparent_70%)] p-[clamp(28px,4vw,56px)]">
        <div className="flex flex-wrap gap-x-[clamp(40px,6vw,96px)] gap-y-10">
          <div className="min-w-0 flex-[1.4_1_280px]">
            {isHome ? (
              <a href="#top" aria-label={t.topLabel} className="inline-flex">
                <Logo className="text-[30px]" />
              </a>
            ) : (
              <Link href={home} aria-label={t.homeLabel} className="inline-flex">
                <Logo className="text-[30px]" />
              </Link>
            )}
            <p className="mt-[18px] max-w-[22rem] text-[14px] leading-[1.6] text-muted">{f.blurb}</p>
            <div className="mt-[22px] flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full border border-line/12 text-dim transition-colors duration-[180ms] ease-[ease] hover:border-accent hover:bg-accent hover:text-on-accent"
                >
                  <Icon name={s.icon} className="size-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label={f.sectionsLabel} className="flex-[1_1_140px]">
            <p className="k-label">{f.explore}</p>
            <ul className="mt-[18px] flex flex-col gap-1 text-[15px] font-medium text-dim">
              {sections.map((s) => (
                <li key={s.hash}>
                  <a href={href(s.hash)} onClick={onClick} className={link}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={f.pagesLabel} className="flex-[1_1_140px]">
            <p className="k-label">{f.pages}</p>
            <ul className="mt-[18px] flex flex-col gap-1 text-[15px] font-medium text-dim">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={link}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-11 flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 border-t border-line/8 pt-6 text-[13px] text-subtle">
          <span>
            © {new Date().getFullYear()} Kodo. {f.rights}
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            <span>{f.built}</span>
            <LangSwitch />
          </div>
        </div>
      </div>
    </footer>
  );
}
