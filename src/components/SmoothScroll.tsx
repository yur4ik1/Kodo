"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 767px)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;
    globalLenis = lenis;
    if (locks > 0) lenis.stop();

    /* Drive Lenis from GSAP's ticker and keep ScrollTrigger in sync — this is
       what makes pinned / scrub animations buttery instead of jittery. */
    lenis.on("scroll", ScrollTrigger.update);
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      globalLenis = null;
    };
  }, []);

  useEffect(() => {
    /* A #section in the URL (shared link, or a section link from a subpage)
       is already scrolled to by the browser / Next.js — keep it. */
    if (window.location.hash) return;
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return <>{children}</>;
}
