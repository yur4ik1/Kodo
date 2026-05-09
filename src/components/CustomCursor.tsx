"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.innerWidth < 768) return;
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    const pos = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    let isHovering = false;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const lerp = () => {
      const speed = isHovering ? 0.15 : 0.12;
      pos.x += (mouse.x - pos.x) * speed;
      pos.y += (mouse.y - pos.y) * speed;
      cursor.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      requestAnimationFrame(lerp);
    };

    const hoverTargets = "a, button, [data-magnetic]";

    const onEnter = () => {
      isHovering = true;
      gsap.to(dot, {
        width: 48,
        height: 48,
        opacity: 0.6,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const onLeave = () => {
      isHovering = false;
      gsap.to(dot, {
        width: 10,
        height: 10,
        opacity: 0.9,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    requestAnimationFrame(lerp);

    document.querySelectorAll(hoverTargets).forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    const observer = new MutationObserver(() => {
      document.querySelectorAll(hoverTargets).forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      observer.disconnect();
      document.querySelectorAll(hoverTargets).forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] mix-blend-difference hidden md:block">
      <div ref={cursorRef} className="fixed top-0 left-0">
        <div
          ref={dotRef}
          className="rounded-full bg-accent -translate-x-1/2 -translate-y-1/2"
          style={{ width: 10, height: 10, opacity: 0.9 }}
        />
      </div>
    </div>
  );
}
