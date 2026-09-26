"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion, canHover } from "@/lib/motion";

export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotWrapRef = useRef<HTMLDivElement>(null);
  const ringWrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !canHover()) return;
    const dotWrap = dotWrapRef.current;
    const ringWrap = ringWrapRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!dotWrap || !ringWrap || !ring || !dot) return;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...mouse, shown: false };
    let isHovering = false;
    let raf = 0;

    /* Wrapper carries position; the visual child carries centering + hover scale,
       so GSAP's translate never fights the -translate-1/2 centering. */
    const dotX = gsap.quickSetter(dotWrap, "x", "px");
    const dotY = gsap.quickSetter(dotWrap, "y", "px");

    const onMove = (e: MouseEvent) => {
      if (!ringPos.shown) {
        /* Hidden until the first real mouse move (touch / reduced motion never get here) */
        ringPos.shown = true;
        ringPos.x = e.clientX;
        ringPos.y = e.clientY;
        if (rootRef.current) rootRef.current.style.opacity = "1";
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      dotX(mouse.x);
      dotY(mouse.y);
    };

    const render = () => {
      ringPos.x += (mouse.x - ringPos.x) * (isHovering ? 0.24 : 0.16);
      ringPos.y += (mouse.y - ringPos.y) * (isHovering ? 0.24 : 0.16);
      ringWrap.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`;
      raf = requestAnimationFrame(render);
    };

    const hoverTargets = "a, button, [data-magnetic], input, textarea, [role='button']";

    const onEnter = () => {
      isHovering = true;
      gsap.to(ring, { width: 56, height: 56, borderWidth: 0, backgroundColor: "rgba(255,122,61,0.14)", duration: 0.3, ease: "power2.out" });
      gsap.to(dot, { width: 4, height: 4, duration: 0.3, ease: "power2.out" });
    };
    const onLeave = () => {
      isHovering = false;
      gsap.to(ring, { width: 34, height: 34, borderWidth: 1.5, backgroundColor: "rgba(255,122,61,0)", duration: 0.3, ease: "power2.out" });
      gsap.to(dot, { width: 8, height: 8, duration: 0.3, ease: "power2.out" });
    };

    const bind = (el: Element) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    };
    const unbind = (el: Element) => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(render);
    document.querySelectorAll(hoverTargets).forEach(bind);

    const observer = new MutationObserver(() => {
      document.querySelectorAll(hoverTargets).forEach((el) => {
        unbind(el);
        bind(el);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      observer.disconnect();
      document.querySelectorAll(hoverTargets).forEach(unbind);
    };
  }, []);

  return (
    <div ref={rootRef} className="pointer-events-none fixed inset-0 z-[9999] hidden opacity-0 md:block">
      <div ref={ringWrapRef} className="fixed top-0 left-0 will-change-transform">
        <div
          ref={ringRef}
          className="rounded-full border-ember -translate-x-1/2 -translate-y-1/2"
          style={{ width: 34, height: 34, borderWidth: 1.5, borderStyle: "solid" }}
        />
      </div>
      <div ref={dotWrapRef} className="fixed top-0 left-0 will-change-transform">
        <div ref={dotRef} className="w-2 h-2 rounded-full bg-ember -translate-x-1/2 -translate-y-1/2" />
      </div>
    </div>
  );
}
