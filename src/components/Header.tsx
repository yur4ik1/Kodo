"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import gsap from "gsap";
import MagneticButton from "./MagneticButton";
import { getLenis } from "./SmoothScroll";
import { trackEvent } from "@/lib/analytics";
import { useTheme } from "./ThemeProvider";

const serviceLinks = [
  { href: "/webflow-development", label: "Webflow Development" },
  { href: "/react-development", label: "React Development" },
  { href: "/hubspot-development", label: "HubSpot Development" },
];

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { preference, resolvedTheme, cyclePreference } = useTheme();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMenu = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    setMenuOpen(true);

    const lenis = getLenis();
    if (lenis) lenis.stop();
    document.documentElement.style.overflow = "hidden";

    const menu = menuRef.current;
    if (!menu) { isAnimating.current = false; return; }

    gsap.set(menu, { visibility: "visible", opacity: 1 });

    const items = menu.querySelectorAll(".mob-link");
    const btn = menu.querySelector(".mob-cta");
    const footer = menu.querySelector(".mob-footer");

    gsap.fromTo(
      items,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: "power3.out", delay: 0.05 }
    );
    gsap.fromTo(
      [btn, footer],
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        stagger: 0.05,
        ease: "power3.out",
        delay: 0.25,
        onComplete: () => { isAnimating.current = false; },
      }
    );
  }, []);

  const closeMenu = useCallback((onDone?: () => void) => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    const menu = menuRef.current;
    if (!menu) {
      setMenuOpen(false);
      isAnimating.current = false;
      return;
    }

    gsap.to(menu, {
      opacity: 0,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => {
        gsap.set(menu, { visibility: "hidden" });
        setMenuOpen(false);
        document.documentElement.style.overflow = "";
        const lenis = getLenis();
        if (lenis) lenis.start();
        isAnimating.current = false;
        onDone?.();
      },
    });
  }, []);

  const toggleMenu = useCallback(() => {
    if (menuOpen) closeMenu();
    else openMenu();
  }, [menuOpen, openMenu, closeMenu]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768 && menuOpen) {
        const menu = menuRef.current;
        if (menu) gsap.set(menu, { visibility: "hidden", opacity: 0 });
        setMenuOpen(false);
        document.documentElement.style.overflow = "";
        const lenis = getLenis();
        if (lenis) lenis.start();
        isAnimating.current = false;
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [menuOpen]);

  useEffect(() => {
    return () => {
      document.documentElement.style.overflow = "";
      const lenis = getLenis();
      if (lenis) lenis.start();
    };
  }, []);

  const scrollToHash = useCallback((hash: string) => {
    const id = hash.replace(/^\/?#/, "");
    const tryScroll = (attempts = 0) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else if (attempts < 20) {
        setTimeout(() => tryScroll(attempts + 1), 100);
      }
    };
    tryScroll();
  }, []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const href = e.currentTarget.getAttribute("href") || "";
      const hash = href.includes("#") ? "#" + href.split("#")[1] : "";

      const doScroll = () => {
        if (hash) scrollToHash(hash);
      };

      if (menuOpen) {
        closeMenu(() => {
          if (!isHome && hash) {
            router.push("/");
            setTimeout(doScroll, 300);
          } else {
            doScroll();
          }
        });
      } else {
        if (!isHome && hash) {
          router.push("/");
          setTimeout(doScroll, 300);
        } else {
          doScroll();
        }
      }
    },
    [closeMenu, menuOpen, isHome, router, scrollToHash]
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
          menuOpen
            ? "z-[60] bg-background"
            : scrolled
              ? "z-50 bg-background/80 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.06)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.06)]"
              : "z-50 bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between h-16 md:h-[72px]">
          <Link href="/" className="select-none relative z-[60]" aria-label="Kodo - Home">
            <Image src="/logo.svg" alt="Kodo" width={100} height={32} priority className="site-logo" />
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            <div
              className="relative"
              onMouseEnter={() => { if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current); setServicesOpen(true); }}
              onMouseLeave={() => { dropdownTimeout.current = setTimeout(() => setServicesOpen(false), 150); }}
            >
              <a
                href={isHome ? "#services" : "/#services"}
                onClick={handleNavClick}
                className="relative px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground rounded-full hover:bg-foreground/5 transition-all duration-200 group inline-flex items-center gap-1"
              >
                Services
                <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-4 h-0.5 bg-accent rounded-full transition-all duration-300" />
              </a>
              <div className={`absolute top-full left-0 pt-2 transition-all duration-200 ${servicesOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"}`}>
                <div className="bg-card rounded-xl shadow-lg border border-border/50 py-2 min-w-[220px]">
                  {serviceLinks.map((s) => (
                    <Link key={s.href} href={s.href} className="flex items-center px-4 py-2.5 text-sm text-foreground/70 hover:text-foreground hover:bg-foreground/5 transition-colors">
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={isHome ? link.href : `/${link.href}`}
                onClick={handleNavClick}
                className="relative px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground rounded-full hover:bg-foreground/5 transition-all duration-200 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-4 h-0.5 bg-accent rounded-full transition-all duration-300" />
              </a>
            ))}
            <Link
              href="/blog"
              className="relative px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground rounded-full hover:bg-foreground/5 transition-all duration-200 group"
            >
              Blog
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-4 h-0.5 bg-accent rounded-full transition-all duration-300" />
            </Link>
            <Link
              href="/about"
              className="relative px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground rounded-full hover:bg-foreground/5 transition-all duration-200 group"
            >
              About
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-4 h-0.5 bg-accent rounded-full transition-all duration-300" />
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                trackEvent("click_theme_cycle", { preference, resolved: resolvedTheme });
                cyclePreference();
              }}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-card text-foreground hover:bg-surface transition-colors"
              aria-label={
                preference === "auto"
                  ? "Theme follows time of day. Click to lock light mode."
                  : preference === "light"
                    ? "Light theme locked. Click for dark."
                    : "Dark theme locked. Click for auto (time of day)."
              }
            >
              {preference === "auto" ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : preference === "dark" ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>
            <MagneticButton strength={0.25}>
              <button
                onClick={() => { trackEvent("click_start_project", { section: "header" }); window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } })); }}
                className="inline-flex items-center gap-1.5 h-9 px-5 text-sm font-medium rounded-full btn--gold transition-all active:scale-[0.97] cursor-pointer"
              >
                Start a project
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                </svg>
              </button>
            </MagneticButton>
          </div>

          <button
            onClick={toggleMenu}
            className="relative z-[60] flex md:hidden items-center justify-center w-10 h-10 -mr-2"
            aria-label="Toggle menu"
          >
            <div className="relative w-5 h-4 flex flex-col justify-between">
              <span
                className={`block h-[2px] bg-foreground rounded-full transition-all duration-300 origin-center ${
                  menuOpen ? "rotate-45 translate-y-[7px]" : ""
                }`}
              />
              <span
                className={`block h-[2px] bg-foreground rounded-full transition-all duration-200 ${
                  menuOpen ? "opacity-0 scale-x-0" : ""
                }`}
              />
              <span
                className={`block h-[2px] bg-foreground rounded-full transition-all duration-300 origin-center ${
                  menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      <div
        ref={menuRef}
        className="fixed inset-0 z-[55] bg-background md:hidden flex flex-col"
        style={{ visibility: "hidden", opacity: 0, touchAction: "none", overscrollBehavior: "none" }}
      >
        <div className="h-16 flex-none" />

        <div className="flex-1 flex flex-col justify-center px-8 gap-0 overflow-hidden">
          <a
            href={isHome ? "#services" : "/#services"}
            onClick={handleNavClick}
            className="mob-link group flex items-center justify-between py-2.5 border-b border-border/50"
          >
            <span className="text-xl font-bold tracking-tight group-active:text-accent transition-colors">Services</span>
            <svg className="w-4 h-4 text-muted group-active:text-accent transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" /></svg>
          </a>
          <div className="mob-link flex flex-col pl-4 gap-0">
            {serviceLinks.map((s) => (
              <Link key={s.href} href={s.href} onClick={() => closeMenu()} className="group flex items-center justify-between py-2 border-b border-border/30">
                <span className="text-sm font-medium text-muted group-active:text-accent transition-colors">{s.label}</span>
                <svg className="w-3.5 h-3.5 text-border group-active:text-accent transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" /></svg>
              </Link>
            ))}
          </div>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={isHome ? link.href : `/${link.href}`}
              onClick={handleNavClick}
              className="mob-link group flex items-center justify-between py-2.5 border-b border-border/50"
            >
              <span className="text-xl font-bold tracking-tight group-active:text-accent transition-colors">
                {link.label}
              </span>
              <svg
                className="w-4 h-4 text-muted group-active:text-accent transition-all"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
              </svg>
            </a>
          ))}
          <Link
            href="/blog"
            onClick={() => closeMenu()}
            className="mob-link group flex items-center justify-between py-2.5 border-b border-border/50"
          >
            <span className="text-xl font-bold tracking-tight group-active:text-accent transition-colors">Blog</span>
            <svg className="w-4 h-4 text-muted group-active:text-accent transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" /></svg>
          </Link>
          <Link
            href="/about"
            onClick={() => closeMenu()}
            className="mob-link group flex items-center justify-between py-2.5 border-b border-border/50"
          >
            <span className="text-xl font-bold tracking-tight group-active:text-accent transition-colors">About</span>
            <svg className="w-4 h-4 text-muted group-active:text-accent transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" /></svg>
          </Link>

          <button
            onClick={() => {
              closeMenu(() => {
                trackEvent("click_start_project", { section: "mobile_menu" });
                window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } }));
              });
            }}
            className="mob-cta mt-6 w-full h-12 rounded-full btn--gold text-sm font-semibold active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            Start a project
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
            </svg>
          </button>
        </div>

        <div className="mob-footer px-8 pb-8 flex items-center justify-between flex-none gap-4">
          <span className="text-xs text-muted">&copy; {new Date().getFullYear()} Kodo</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                trackEvent("click_theme_cycle", { preference, resolved: resolvedTheme });
                cyclePreference();
              }}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card text-foreground"
              aria-label={
                preference === "auto"
                  ? "Theme: auto. Next: light"
                  : preference === "light"
                    ? "Theme: light. Next: dark"
                    : "Theme: dark. Next: auto"
              }
            >
              {preference === "auto" ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : preference === "dark" ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>
          <div className="flex items-center gap-4">
            <a href="https://t.me/yur4ik_69" target="_blank" rel="noopener noreferrer" className="text-muted active:text-foreground transition-colors" aria-label="Telegram">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
            </a>
            <a href="https://wa.me/380675455731" target="_blank" rel="noopener noreferrer" className="text-muted active:text-foreground transition-colors" aria-label="WhatsApp">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/yurii-kachan-37919a224/" target="_blank" rel="noopener noreferrer" className="text-muted active:text-foreground transition-colors" aria-label="LinkedIn">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
          </div>
          </div>
        </div>
      </div>
    </>
  );
}
