"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/* GSAP's power2 curves, as used before */
const power2InOut = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
const POWER2_OUT = "cubic-bezier(.33,1,.68,1)";
const POWER2_IN_OUT = "cubic-bezier(.45,0,.55,1)";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  /* Reduced motion skips the count: ready from the start */
  const [ready, setReady] = useState(prefersReducedMotion);

  /* Count 0 → 100 in 1.4s: the wordmark fills ember left→right, the dot lights up last. */
  useEffect(() => {
    /* Desktop-only intro: below md it is hidden by CSS, so finish at once */
    if (!window.matchMedia("(min-width: 768px)").matches) {
      onComplete();
      return;
    }
    const paint = (v: number) => {
      fillRef.current?.style.setProperty("--fill", `${v}%`);
      if (dotRef.current) dotRef.current.style.opacity = `${Math.max(0, (v - 86) / 14)}`;
      if (counterRef.current) counterRef.current.textContent = `${Math.round(v)}`;
    };
    if (prefersReducedMotion()) {
      paint(100);
      return;
    }
    const t0 = performance.now();
    let raf = requestAnimationFrame(function step(now) {
      const p = Math.min(1, Math.max(0, (now - t0) / 1400));
      paint(power2InOut(p) * 100);
      if (p < 1) raf = requestAnimationFrame(step);
      else setReady(true);
    });
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  /* Exit: lift the wordmark, fade the whole overlay away. */
  useEffect(() => {
    if (!ready) return;
    const root = rootRef.current;
    if (prefersReducedMotion() || !root) {
      onComplete();
      return;
    }
    wordRef.current?.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }], {
      duration: 550,
      easing: POWER2_OUT,
      fill: "forwards",
    });
    const fade = root.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 500,
      delay: 300,
      easing: POWER2_IN_OUT,
      fill: "forwards",
    });
    fade.onfinish = onComplete;
    return () => {
      fade.onfinish = null;
    };
  }, [ready, onComplete]);

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] hidden items-center justify-center bg-canvas md:flex">
      <div ref={wordRef} className="inline-flex items-end">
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

      <span ref={counterRef} className="absolute right-8 bottom-8 font-mono text-[14px] text-subtle tabular-nums">
        0
      </span>
    </div>
  );
}
