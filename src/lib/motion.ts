/**
 * Motion guards — shared across GSAP-driven components.
 * GSAP tweens ignore `prefers-reduced-motion` on their own, so every kinetic
 * timeline must check these before running (the CSS block in globals.css only
 * covers CSS animations/transitions, not JS tweens).
 */

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True only on devices with a precise, hovering pointer (desktop mice). */
export function canHover(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}
