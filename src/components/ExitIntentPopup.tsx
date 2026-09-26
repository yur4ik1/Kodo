"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { isScrollLocked } from "./SmoothScroll";
import { useDialog } from "@/hooks/useDialog";
import { trackEvent } from "@/lib/analytics";
import { openContactModal } from "@/lib/site";

/* ─── Exit-Intent / Timed Lead Capture Popup ─── */

export default function ExitIntentPopup() {
  const [show, setShow] = useState(false);
  const dismissed = useRef(false);
  const shown = useRef(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Don't show if already dismissed
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("exitPopupDismissed")) {
      dismissed.current = true;
      return;
    }

    function triggerPopup() {
      if (dismissed.current || shown.current) return;
      // Never stack on top of the preloader, an open modal or the mobile menu
      if (isScrollLocked()) return;
      shown.current = true;
      setShow(true);
      trackEvent("exit_popup_shown");
    }

    // Exit-intent: mouse leaves viewport (desktop only)
    function handleMouseLeave(e: MouseEvent) {
      if (e.clientY <= 0) {
        triggerPopup();
      }
    }

    // Timed trigger: 45 seconds on page
    const timer = setTimeout(triggerPopup, 45000);

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      clearTimeout(timer);
    };
  }, []);

  function handleDismiss() {
    setShow(false);
    dismissed.current = true;
    sessionStorage.setItem("exitPopupDismissed", "1");
  }

  useDialog(show, cardRef, backdropRef, handleDismiss);

  function handleCTA() {
    trackEvent("exit_popup_cta_click");
    handleDismiss();
    openContactModal({ mode: "audit" });
  }

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[140] flex items-center justify-center p-3">
      <div
        ref={backdropRef}
        onClick={handleDismiss}
        aria-hidden="true"
        className="absolute inset-0 bg-[rgba(10,7,6,.72)] backdrop-blur-[10px]"
      />
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-title"
        tabIndex={-1}
        className="relative w-full max-w-[440px] overflow-hidden rounded-[32px] border border-haze/10 bg-panel px-7 pt-10 pb-7 text-center shadow-[0_40px_120px_-30px_rgba(0,0,0,.9)] outline-none"
      >
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close"
          className="absolute top-4 right-4 grid size-11 cursor-pointer place-items-center rounded-full border border-haze/12 bg-haze/5 text-cream transition-colors duration-[180ms] ease-[ease] hover:bg-haze/12"
        >
          <Icon name="x" className="size-[18px]" />
        </button>

        <span className="k-tile mx-auto size-16 rounded-[22px]">
          <Icon name="sparkles" className="size-7" />
        </span>

        <h2 id="exit-title" className="mt-6 text-[28px] leading-[1.1] font-semibold tracking-[-0.035em]">
          Before you go…
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-[15px] leading-[1.55] text-pretty text-muted">
          Get a <strong className="font-semibold text-cream">free website audit</strong>: we&apos;ll review your
          site&apos;s performance, SEO and conversion potential. No strings attached.
        </p>

        <button type="button" onClick={handleCTA} className="k-btn k-btn-sun k-btn-sun-glow mt-7 flex h-[52px] w-full text-[15px]">
          Get my free audit
          <Icon name="arrow-right" className="size-4" />
        </button>
        <button
          type="button"
          onClick={handleDismiss}
          className="mt-4 cursor-pointer text-[14px] text-muted transition-colors duration-[180ms] ease-[ease] hover:text-cream"
        >
          No thanks, I&apos;m just browsing
        </button>
      </div>
    </div>
  );
}
