"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import gsap from "gsap";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const counter = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => setReady(true),
    });

    tl.to(counter, {
      value: 100,
      duration: 1,
      ease: "power2.inOut",
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = `${Math.round(counter.value)}`;
        }
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${counter.value / 100})`;
        }
      },
    });
  }, []);

  useEffect(() => {
    if (!ready) return;

    const tl = gsap.timeline({
      onComplete: () => onComplete(),
    });

    tl.to(".preloader-text", {
      y: -40,
      opacity: 0,
      duration: 0.4,
      stagger: 0.05,
      ease: "power3.in",
    }).to(
      preloaderRef.current,
      {
        yPercent: -100,
        duration: 0.6,
        ease: "power4.inOut",
      },
      "-=0.1"
    );
  }, [ready, onComplete]);

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
    >
      <div className="flex flex-col items-center gap-8">
        <div className="preloader-text">
          <Logo iconSize={40} textClassName="text-2xl font-extrabold tracking-[-0.045em]" priority />
        </div>

        <div className="w-48 md:w-64 flex flex-col items-center gap-4">
          <div className="w-full h-[2px] bg-foreground/10 rounded-full overflow-hidden">
            <div
              ref={progressRef}
              className="h-full bg-accent origin-left"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <span
            ref={counterRef}
            className="preloader-text text-muted text-sm font-mono tabular-nums"
          >
            0
          </span>
        </div>
      </div>
    </div>
  );
}
