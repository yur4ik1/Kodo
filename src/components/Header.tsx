"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Icon, { type IconName } from "./Icon";
import LangSwitch from "./LangSwitch";
import { useLocale } from "./LocaleProvider";
import Logo from "./Logo";
import { lockScroll } from "./SmoothScroll";
import { useSectionNav } from "@/hooks/useSectionNav";
import { localePath } from "@/i18n/config";
import { trackEvent } from "@/lib/analytics";
import { prefersReducedMotion } from "@/lib/motion";
import { openContactModal, SERVICE_PAGES, SOCIALS } from "@/lib/site";

const navItem =
  "flex h-10 items-center rounded-full px-3.5 transition-colors duration-[180ms] ease-[ease] hover:bg-line/7 hover:text-fg";

export default function Header() {
  const { locale, t } = useLocale();
  const { isHome, home, href, onClick } = useSectionNav();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const svcTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const sections = [
    { hash: "#work", label: t.nav.work },
    { hash: "#process", label: t.nav.process },
  ];
  const pages = [
    { href: "/blog", label: t.nav.blog },
    { href: localePath(locale, "/about"), label: t.nav.about },
  ];
  const servicePages = SERVICE_PAGES.map((p, i) => ({ ...p, href: localePath(locale, p.path), ...t.services[i] }));

  /* Scroll progress bar. At the very top the nav is a clear pill with a fine
     outline; once the page moves it fills with white glass. */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.transform = `scaleX(${(max > 0 ? window.scrollY / max : 0).toFixed(4)})`;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* Mobile menu: lock the page, stagger the rows in, close on desktop widths */
  useEffect(() => {
    if (!menuOpen) return;
    const release = lockScroll();
    if (!prefersReducedMotion()) {
      menuRef.current?.querySelectorAll<HTMLElement>("[data-mlink]").forEach((el, i) =>
        el.animate([{ opacity: 0, transform: "translateY(22px)" }, { opacity: 1, transform: "none" }], {
          duration: 420,
          delay: 30 + i * 35,
          easing: "cubic-bezier(.22,.61,.36,1)",
          fill: "backwards",
        })
      );
    }
    const mq = window.matchMedia("(min-width: 980px)");
    const onMq = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onMq);
    return () => {
      release();
      mq.removeEventListener("change", onMq);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      setSvcOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => () => clearTimeout(svcTimer.current), []);

  const svcEnter = () => {
    clearTimeout(svcTimer.current);
    setSvcOpen(true);
  };
  const svcLeave = () => {
    clearTimeout(svcTimer.current);
    svcTimer.current = setTimeout(() => setSvcOpen(false), 160);
  };
  /* Mouse clicks only ever open (hover already did); keyboard toggles */
  const svcToggle = (e: React.MouseEvent) => {
    if (e.detail === 0 || !svcOpen) setSvcOpen((o) => !o);
  };

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const startProject = (section: string) => {
    trackEvent("click_start_project", { section });
    setMenuOpen(false);
    openContactModal({ mode: "project" });
  };

  const mobileLinks: { label: string; href: string; icon: IconName; hash?: boolean }[] = [
    ...[{ hash: "#services", label: t.nav.services }, ...sections, { hash: "#faq", label: t.nav.faq }].map((s) => ({
      label: s.label,
      href: href(s.hash),
      icon: "arrow-right" as const,
      hash: true,
    })),
    ...pages.map((p) => ({ label: p.label, href: p.href, icon: "arrow-up-right" as const })),
  ];

  return (
    <>
      <div
        ref={barRef}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-[linear-gradient(90deg,var(--color-accent),var(--color-lilac))] [transform:scaleX(0)]"
      />

      <header className="pointer-events-none fixed inset-x-0 top-3 z-[60] flex justify-center px-3">
        <nav
          aria-label={t.nav.label}
          className={`pointer-events-auto flex w-full max-w-[1160px] items-center justify-between gap-2.5 rounded-full border py-1.5 pr-1.5 pl-[18px] backdrop-blur-[16px] backdrop-saturate-140 transition-[background-color,border-color] duration-300 ease-[ease] ${
            scrolled ? "border-line/8 bg-card/80 shadow-[0_10px_30px_-18px_rgba(16,20,40,.25)]" : "border-line/14 bg-transparent"
          }`}
        >
          {isHome ? (
            <a href="#top" aria-label={t.homeLabel} className="flex min-h-11 items-center pr-1.5">
              <Logo />
            </a>
          ) : (
            <Link href={home} aria-label={t.homeLabel} className="flex min-h-11 items-center pr-1.5">
              <Logo />
            </Link>
          )}

          <ul className="hidden items-center gap-0.5 text-[14px] font-medium text-quiet nav:flex">
            <li className="relative" onMouseEnter={svcEnter} onMouseLeave={svcLeave}>
              <button
                type="button"
                onClick={svcToggle}
                aria-expanded={svcOpen}
                aria-controls="svc-menu"
                className={`${navItem} cursor-pointer gap-1.5`}
              >
                {t.nav.services}
                <Icon
                  name="chevron-down"
                  className={`size-3.5 transition-transform duration-[220ms] ease-[ease] ${svcOpen ? "rotate-180" : ""}`}
                />
              </button>
              {svcOpen && (
                <div id="svc-menu" className="absolute top-full -left-2 pt-2.5">
                  <ul className="min-w-[290px] rounded-[26px] border border-line/8 bg-card/97 p-2 shadow-[0_30px_70px_-24px_rgba(16,20,40,.26)]">
                    {servicePages.map((p) => (
                      <li key={p.href}>
                        <Link
                          href={p.href}
                          onClick={() => setSvcOpen(false)}
                          className="flex items-center gap-3.5 rounded-[18px] px-3 py-2.5 transition-colors duration-[160ms] ease-[ease] hover:bg-line/6 hover:text-fg"
                        >
                          <span className="k-tile size-10 rounded-[14px]">
                            <Icon name={p.icon} className="size-[18px]" />
                          </span>
                          <span className="flex flex-col gap-0.5">
                            <span className="text-[15px] font-semibold text-fg">{p.title}</span>
                            <span className="text-[12px] text-muted">{p.sub}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
            {sections.map((s) => (
              <li key={s.hash}>
                <a href={href(s.hash)} onClick={onClick} className={navItem}>
                  {s.label}
                </a>
              </li>
            ))}
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={navItem}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <div className="hidden nav:block">
              <LangSwitch />
            </div>
            <div className="nav:hidden">
              <LangSwitch compact />
            </div>
            <button
              type="button"
              data-magnetic
              onClick={() => startProject("header")}
              className="k-btn k-btn-primary k-btn-nav hidden h-11 gap-2 px-5 text-[14px] whitespace-nowrap xs:flex"
            >
              {t.nav.start}
              <Icon name="arrow-right" className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-line/12 bg-line/5 text-fg transition-colors duration-[180ms] ease-[ease] hover:bg-line/10 nav:hidden"
            >
              <Icon name={menuOpen ? "x" : "menu"} className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div
          ref={menuRef}
          data-lenis-prevent
          className="fixed inset-0 z-[55] flex flex-col overflow-auto bg-canvas px-6 pt-[92px] pb-7"
        >
          <nav aria-label={t.nav.mobileLabel} className="flex-1">
            <ul>
              {mobileLinks.map((l) => (
                <li key={l.label} data-mlink>
                  {l.hash ? (
                    <a
                      href={l.href}
                      onClick={(e) => onClick(e, closeMenu)}
                      className="flex min-h-[62px] items-center justify-between gap-3 border-b border-line/8 text-[28px] font-semibold tracking-[-0.03em]"
                    >
                      {l.label}
                      <Icon name={l.icon} className="size-5 text-subtle" />
                    </a>
                  ) : (
                    <Link
                      href={l.href}
                      onClick={closeMenu}
                      className="flex min-h-[62px] items-center justify-between gap-3 border-b border-line/8 text-[28px] font-semibold tracking-[-0.03em]"
                    >
                      {l.label}
                      <Icon name={l.icon} className="size-5 text-subtle" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <ul data-mlink className="mt-5 flex flex-wrap gap-2">
              {servicePages.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    onClick={closeMenu}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line/8 bg-card/70 px-4 text-[14px] font-medium text-soft"
                  >
                    <Icon name={p.icon} className="size-[15px] text-accent-ink" />
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            data-mlink
            onClick={() => startProject("mobile_menu")}
            className="k-btn k-btn-primary mt-7 h-14 w-full text-[16px]"
          >
            {t.nav.start}
            <Icon name="arrow-right" className="size-4" />
          </button>
          <div data-mlink className="mt-[22px] flex items-center justify-between gap-3 text-[13px] text-subtle">
            <span>© {new Date().getFullYear()} Kodo</span>
            <span className="flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full border border-line/12 text-soft"
                >
                  <Icon name={s.icon} className="size-[18px]" />
                </a>
              ))}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
