"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, canHover } from "@/lib/motion";

const TARGETS = "a, button, [data-magnetic], input, textarea, [role='button']";

/* Violet dot + trailing ring. The ring swells over interactive elements
   (CSS transitions keyed off data-hover); hidden until the first mouse move. */
export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotWrapRef = useRef<HTMLDivElement>(null);
  const ringWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const dotWrap = dotWrapRef.current;
    const ringWrap = ringWrapRef.current;
    if (prefersReducedMotion() || !canHover() || !root || !dotWrap || !ringWrap) return;

    const mouse = { x: 0, y: 0 };
    const ring = { x: 0, y: 0 };
    let hovering = false;
    let shown = false;
    let raf = 0;

    /* The ring eases toward the pointer and parks once it has caught up */
    const render = () => {
      const k = hovering ? 0.24 : 0.16;
      ring.x += (mouse.x - ring.x) * k;
      ring.y += (mouse.y - ring.y) * k;
      ringWrap.style.transform = `translate3d(${ring.x}px,${ring.y}px,0)`;
      raf = Math.abs(mouse.x - ring.x) + Math.abs(mouse.y - ring.y) > 0.1 ? requestAnimationFrame(render) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!shown) {
        shown = true;
        ring.x = mouse.x;
        ring.y = mouse.y;
        root.style.opacity = "1";
      }
      dotWrap.style.transform = `translate3d(${mouse.x}px,${mouse.y}px,0)`;
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onOver = (e: PointerEvent) => {
      const hit = e.target instanceof Element && !!e.target.closest(TARGETS);
      if (hit === hovering) return;
      hovering = hit;
      root.toggleAttribute("data-hover", hit);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
    };
  }, []);

  return (
    <div ref={rootRef} className="group pointer-events-none fixed inset-0 z-[9999] hidden opacity-0 md:block">
      <div ref={ringWrapRef} className="fixed top-0 left-0 will-change-transform">
        <div className="size-[34px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-solid border-accent bg-[rgba(58,23,240,0)] transition-[width,height,border-width,background-color] duration-300 ease-[cubic-bezier(.33,1,.68,1)] group-data-[hover]:size-14 group-data-[hover]:border-0 group-data-[hover]:bg-[rgba(58,23,240,.14)]" />
      </div>
      <div ref={dotWrapRef} className="fixed top-0 left-0 will-change-transform">
        <div className="size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent transition-[width,height] duration-300 ease-[cubic-bezier(.33,1,.68,1)] group-data-[hover]:size-1" />
      </div>
    </div>
  );
}
