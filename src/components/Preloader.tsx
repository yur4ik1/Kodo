"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  /* Count 0 → 100: the wordmark fills violet left→right, the dot lights up last. */
  useEffect(() => {
    if (prefersReducedMotion()) {
      fillRef.current?.style.setProperty("--fill", "100%");
      if (dotRef.current) dotRef.current.style.opacity = "1";
      if (counterRef.current) counterRef.current.textContent = "100";
      setReady(true);
      return;
    }

    const obj = { v: 0 };
    const tl = gsap.timeline({ onComplete: () => setReady(true) });
    tl.to(obj, {
      v: 100,
      duration: 1.4,
      ease: "power2.inOut",
      onUpdate: () => {
        const v = obj.v;
        fillRef.current?.style.setProperty("--fill", `${v}%`);
        if (dotRef.current) dotRef.current.style.opacity = `${Math.max(0, (v - 86) / 14)}`;
        if (counterRef.current) counterRef.current.textContent = `${Math.round(v)}`;
      },
    });
    return () => { tl.kill(); };
  }, []);

  /* Exit: lift + fade the whole overlay away. */
  useEffect(() => {
    if (!ready) return;
    if (prefersReducedMotion()) {
      onComplete();
      return;
    }
    const tl = gsap.timeline({ onComplete });
    tl.to(".preloader-word", { scale: 1.06, duration: 0.55, ease: "power2.out" })
      .to(rootRef.current, { opacity: 0, duration: 0.5, ease: "power2.inOut" }, "-=0.25");
  }, [ready, onComplete]);

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] bg-background flex items-center justify-center">
      <div className="preloader-word inline-flex items-end">
        <span
          ref={fillRef}
          className="font-display lowercase font-bold text-[clamp(3rem,11vw,5.5rem)] tracking-[-0.04em] leading-none"
          style={{
            background:
              "linear-gradient(90deg, var(--color-accent) var(--fill, 0%), rgba(25,23,28,0.12) var(--fill, 0%))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          kodo
        </span>
        <span
          ref={dotRef}
          aria-hidden
          className="ml-[0.16em] mb-[0.16em] w-3.5 h-3.5 md:w-5 md:h-5 rounded-[3px] bg-accent"
          style={{ opacity: 0 }}
        />
      </div>

      <span
        ref={counterRef}
        className="absolute bottom-8 right-8 text-sm font-mono tabular-nums text-muted"
      >
        0
      </span>
    </div>
  );
}
