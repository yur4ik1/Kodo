"use client";

import Link from "next/link";
import Icon from "./Icon";
import Logo from "./Logo";
import { useSectionNav } from "@/hooks/useSectionNav";
import { SOCIALS } from "@/lib/site";

const SECTIONS = [
  { hash: "#services", label: "Services" },
  { hash: "#work", label: "Work" },
  { hash: "#process", label: "Process" },
  { hash: "#faq", label: "FAQ" },
  { hash: "#contact", label: "Contact" },
];

const PAGES = [
  { href: "/about", label: "About" },
  { href: "/webflow-development", label: "Webflow" },
  { href: "/react-development", label: "React" },
  { href: "/hubspot-development", label: "HubSpot" },
  { href: "/blog", label: "Blog" },
  { href: "/privacy", label: "Privacy" },
];

const link = "inline-flex min-h-9 items-center transition-colors duration-[180ms] ease-[ease] hover:text-white";

export default function Footer() {
  const { isHome, href, onClick } = useSectionNav();

  return (
    <footer className="p-[clamp(8px,1.4vw,18px)]">
      <div className="mx-auto max-w-[1240px] rounded-[clamp(26px,4vw,40px)] border border-haze/6 bg-panel p-[clamp(28px,4vw,56px)]">
        <div className="flex flex-wrap gap-x-[clamp(40px,6vw,96px)] gap-y-10">
          <div className="min-w-0 flex-[1.4_1_280px]">
            {isHome ? (
              <a href="#top" aria-label="Kodo, back to top" className="inline-flex">
                <Logo className="text-[30px]" />
              </a>
            ) : (
              <Link href="/" aria-label="Kodo, home" className="inline-flex">
                <Logo className="text-[30px]" />
              </Link>
            )}
            <p className="mt-[18px] max-w-[22rem] text-[14px] leading-[1.6] text-muted">
              Webflow sites, React products and HubSpot themes. Scoped in writing, then shipped fast so you can run them
              without us.
            </p>
            <div className="mt-[22px] flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full border border-haze/12 text-dim transition-colors duration-[180ms] ease-[ease] hover:border-ember hover:bg-ember hover:text-ember-ink"
                >
                  <Icon name={s.icon} className="size-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer sections" className="flex-[1_1_140px]">
            <p className="k-label">Explore</p>
            <ul className="mt-[18px] flex flex-col gap-1 text-[15px] font-medium text-dim">
              {SECTIONS.map((s) => (
                <li key={s.hash}>
                  <a href={href(s.hash)} onClick={onClick} className={link}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer pages" className="flex-[1_1_140px]">
            <p className="k-label">Pages</p>
            <ul className="mt-[18px] flex flex-col gap-1 text-[15px] font-medium text-dim">
              {PAGES.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={link}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-11 flex flex-wrap justify-between gap-x-6 gap-y-2.5 border-t border-haze/8 pt-6 text-[13px] text-subtle">
          <span>© {new Date().getFullYear()} Kodo. All rights reserved.</span>
          <span>Built in Ukraine · Available worldwide</span>
        </div>
      </div>
    </footer>
  );
}
