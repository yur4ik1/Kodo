"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  /* Reduced motion skips the count: ready from the start */
  const [ready, setReady] = useState(prefersReducedMotion);

  /* Count 0 → 100: the wordmark fills ember left→right, the dot lights up last. */
  useEffect(() => {
    /* Desktop-only intro: below md it is hidden by CSS, so finish at once */
    if (!window.matchMedia("(min-width: 768px)").matches) {
      onComplete();
      return;
    }
    if (prefersReducedMotion()) {
      fillRef.current?.style.setProperty("--fill", "100%");
      if (dotRef.current) dotRef.current.style.opacity = "1";
      if (counterRef.current) counterRef.current.textContent = "100";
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
  }, [onComplete]);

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
    <div ref={rootRef} className="fixed inset-0 z-[100] hidden items-center justify-center bg-canvas md:flex">
      <div className="preloader-word inline-flex items-end">
        <span
          ref={fillRef}
          className="text-[clamp(3rem,11vw,5.5rem)] leading-none font-bold tracking-[-0.04em] lowercase"
          style={{
            background:
              "linear-gradient(90deg, var(--color-ember) var(--fill, 0%), rgb(255 236 220 / 0.12) var(--fill, 0%))",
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
          className="mb-[0.16em] ml-[0.16em] size-3.5 rounded-[3px] bg-ember md:size-5"
          style={{ opacity: 0 }}
        />
      </div>

      <span
        ref={counterRef}
        className="absolute right-8 bottom-8 font-mono text-sm text-subtle tabular-nums"
      >
        0
      </span>
    </div>
  );
}
