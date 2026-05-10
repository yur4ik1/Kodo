"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      // Show after scrolling 500px down
      setVisible(window.scrollY > 500);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[999] md:hidden">
      <div className="bg-card/95 backdrop-blur-xl border-t border-border px-4 py-3 flex items-center gap-3 shadow-[0_-8px_30px_rgba(0,0,0,0.35)]">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold truncate">Ready to start?</p>
          <p className="text-xs text-muted truncate">Handoff or turnkey · From $500</p>
        </div>
        <button
          onClick={() => {
            trackEvent("click_sticky_cta", { section: "mobile_sticky" });
            window.dispatchEvent(
              new CustomEvent("openContactModal", { detail: { mode: "project" } })
            );
          }}
          className="flex-none h-10 px-6 rounded-full btn--gold text-sm font-semibold transition-all active:scale-[0.97] cursor-pointer"
        >
          Start a project
        </button>
      </div>
    </div>
  );
}
