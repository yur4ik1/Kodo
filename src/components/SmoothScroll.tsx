"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import { isLangSwitching } from "@/lib/langSwitch";
import { prefersReducedMotion } from "@/lib/motion";

let globalLenis: Lenis | null = null;

export function getLenis() {
  return globalLenis;
}

/* Scroll lock shared by the preloader, mobile menu and modals. Counted, so one
   overlay closing never unlocks the page while another is still open. Scroll
   containers inside an overlay need data-lenis-prevent to keep scrolling. */
let locks = 0;

function applyLock() {
  const on = locks > 0;
  document.documentElement.style.overflow = on ? "hidden" : "";
  if (on) globalLenis?.stop();
  else globalLenis?.start();
}

/** True while the preloader, menu or a modal holds the page */
export const isScrollLocked = () => locks > 0;

export function lockScroll() {
  locks++;
  applyLock();
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks--;
    applyLock();
  };
}

/* Lenis smooth scrolling on desktop only. Loaded on demand, so phones and
   reduced-motion visitors never download it. */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches || prefersReducedMotion()) return;
    let lenis: Lenis | null = null;
    let cancelled = false;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        touchMultiplier: 2,
        autoRaf: true,
      });
      globalLenis = lenis;
      if (locks > 0) lenis.stop();
    });
    return () => {
      cancelled = true;
      lenis?.destroy();
      if (globalLenis === lenis) globalLenis = null;
    };
  }, []);

  useEffect(() => {
    /* A #section in the URL (shared link, or a section link from a subpage)
       is already scrolled to by the browser / Next.js — keep it. The
       language switch keeps the reader where they were. */
    if (window.location.hash || isLangSwitching()) return;
    if (globalLenis) globalLenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return <>{children}</>;
}
