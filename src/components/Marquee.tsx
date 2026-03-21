"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface MarqueeProps {
  items: string[];
  speed?: number;
  className?: string;
}

export default function Marquee({
  items,
  speed = 25,
  className = "",
}: MarqueeProps) {
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;

    const contentWidth = inner.scrollWidth / 2;

    const tl = gsap.to(inner, {
      x: -contentWidth,
      duration: speed,
      ease: "none",
      repeat: -1,
    });

    return () => { tl.kill(); };
  }, [items, speed]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
      <div ref={innerRef} className="flex whitespace-nowrap">
        {[...Array(2)].map((_, setIdx) =>
          items.map((item, i) => (
            <span
              key={`${setIdx}-${i}`}
              className="inline-flex items-center mx-8 text-base font-bold text-foreground/30 select-none"
            >
              {item}
            </span>
          ))
        )}
      </div>
    </div>
  );
}
