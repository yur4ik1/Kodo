"use client";

import { useEffect, useState, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

/* ─── Exit-Intent / Timed Lead Capture Popup ─── */

export default function ExitIntentPopup() {
  const [show, setShow] = useState(false);
  const dismissed = useRef(false);
  const shown = useRef(false);

  useEffect(() => {
    // Don't show if already dismissed
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("exitPopupDismissed")) {
      dismissed.current = true;
      return;
    }

    function triggerPopup() {
      if (dismissed.current || shown.current) return;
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

  function handleCTA() {
    trackEvent("exit_popup_cta_click");
    handleDismiss();
    window.dispatchEvent(
      new CustomEvent("openContactModal", { detail: { mode: "audit" } })
    );
  }

  if (!show) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[9998] bg-black/50 backdrop-blur-sm"
        onClick={handleDismiss}
        style={{ animation: "fadeIn 0.3s ease" }}
      />

      {/* Popup */}
      <div
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none"
      >
        <div
          className="bg-white rounded-2xl md:rounded-3xl shadow-2xl max-w-md w-full p-8 md:p-10 text-center pointer-events-auto relative"
          style={{ animation: "fadeSlideIn 0.4s ease" }}
        >
          {/* Close button */}
          <button
            onClick={handleDismiss}
            className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-foreground/5 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <svg className="w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Icon */}
          <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
            </svg>
          </div>

          <h3 className="text-2xl font-bold tracking-tight mb-3">
            Before you go...
          </h3>
          <p className="text-muted text-sm leading-relaxed mb-6 max-w-sm mx-auto">
            Get a <strong className="text-foreground">free website audit</strong> - we&apos;ll review your site&apos;s 
            performance, SEO, and conversion potential. No strings attached.
          </p>

          <button
            onClick={handleCTA}
            className="w-full h-12 rounded-full bg-foreground text-white font-semibold text-base hover:bg-foreground/90 transition-all active:scale-[0.98] cursor-pointer mb-3"
          >
            Get my free audit →
          </button>
          <button
            onClick={handleDismiss}
            className="text-sm text-muted hover:text-foreground transition-colors cursor-pointer"
          >
            No thanks, I&apos;m just browsing
          </button>
        </div>
      </div>
    </>
  );
}
