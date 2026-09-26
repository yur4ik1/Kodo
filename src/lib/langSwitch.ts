import { prefersReducedMotion } from "./motion";

/* Language switch with a "blur wave": the browser snapshots the page, the
   router swaps to the other language at the same scroll position, and a
   soft blurred mask sweeps top to bottom revealing the translated page
   (see ::view-transition-* in globals.css). While <html data-lang-switch>
   is set, the incoming page skips its entrance animations and keeps the
   scroll position, so the new snapshot is the finished page. */

let settle: (() => void) | null = null;

/** Called by SiteShell once the new page has mounted */
export function pageReady() {
  settle?.();
  settle = null;
}

export const isLangSwitching = () =>
  typeof document !== "undefined" && document.documentElement.hasAttribute("data-lang-switch");

export function switchLanguage(navigate: () => void) {
  const root = document.documentElement;
  root.setAttribute("data-lang-switch", "");
  const ready = new Promise<void>((resolve) => {
    settle = resolve;
    setTimeout(resolve, 2500); // never hold the page frozen if something goes wrong
  });
  const done = () => root.removeAttribute("data-lang-switch");

  if (prefersReducedMotion() || typeof document.startViewTransition !== "function") {
    navigate();
    ready.then(done);
    return;
  }
  const transition = document.startViewTransition(async () => {
    navigate();
    await ready;
  });
  transition.finished.finally(done);
}
