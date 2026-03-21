"use client";

import { useEffect, useRef, RefObject } from "react";

export function useReveal(
  onReveal: (el: HTMLElement) => void,
  threshold = 0.12
): RefObject<HTMLElement | null> {
  const ref = useRef<HTMLElement | null>(null);
  const revealed = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !revealed.current) {
          revealed.current = true;
          onReveal(el);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [onReveal, threshold]);

  return ref;
}
