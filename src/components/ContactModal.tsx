"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { trackEvent } from "@/lib/analytics";

const projectTypes = [
  "Landing page",
  "Multi-page site",
  "React app",
  "Design + Development",
  "Not sure yet",
];

const budgets = [
  "< $1,000",
  "$1,000 – $3,000",
  "$3,000 – $8,000",
  "$8,000+",
];

const figmaOptions = ["Yes", "No", "In progress"];

const siteProblems = [
  "Slow loading",
  "Low conversions",
  "Outdated design",
  "Not mobile friendly",
  "Other",
];

type ModalMode = "project" | "audit";

export default function ContactModal() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ModalMode>("project");
  const [prefill, setPrefill] = useState<{ projectType?: string; budget?: string }>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{ mode?: ModalMode; projectType?: string; budget?: string }>).detail;
      setMode(detail?.mode === "audit" ? "audit" : "project");
      setPrefill({ projectType: detail?.projectType, budget: detail?.budget });
      setOpen(true);
    };
    window.addEventListener("openContactModal", handler as EventListener);
    return () => window.removeEventListener("openContactModal", handler as EventListener);
  }, []);

  useEffect(() => {
    if (!open) return;
    setSent(false);
    setError("");

    const overlay = overlayRef.current;
    const panel = panelRef.current;
    if (!overlay || !panel) return;

    gsap.fromTo(overlay, { backdropFilter: "blur(0px)", background: "rgba(10,10,10,0)" }, { backdropFilter: "blur(12px)", background: "rgba(10,10,10,0.4)", duration: 0.35, ease: "power2.out" });
    gsap.fromTo(
      panel,
      { scale: 0.85, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.4)" }
    );
  }, [open]);

  const close = () => {
    const overlay = overlayRef.current;
    const panel = panelRef.current;
    if (!overlay || !panel) return;

    gsap.to(panel, { scale: 0.9, opacity: 0, duration: 0.25, ease: "power2.in" });
    gsap.to(overlay, {
      backdropFilter: "blur(0px)",
      background: "rgba(10,10,10,0)",
      duration: 0.25,
      delay: 0.05,
      ease: "power2.in",
      onComplete: () => setOpen(false),
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError("");

    const fd = new FormData(e.currentTarget);
    const data: Record<string, string> = { mode };
    fd.forEach((value, key) => { data[key] = value as string; });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to send");
      trackEvent("form_submit", { mode, section: "contact_modal" });
      setSent(true);
    } catch {
      setError("Something went wrong. Try emailing us directly.");
    } finally {
      setSending(false);
    }
  };

  if (!open) return null;

  const inputCls =
    "w-full h-11 px-4 rounded-xl border border-border bg-surface text-sm text-foreground placeholder:text-muted/60 outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all";
  const labelCls = "block text-xs font-semibold text-foreground/70 mb-1.5";

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9998] flex items-center justify-center p-4"
      onClick={(e) => e.target === overlayRef.current && close()}
    >
      <div
        ref={panelRef}
        className="relative w-full max-w-lg bg-card rounded-2xl shadow-2xl border border-border overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between px-6 pt-6 pb-0">
          <div>
            <h3 className="text-lg font-bold tracking-tight">
              {mode === "audit" ? "Get a free audit" : "Start a project"}
            </h3>
            <p className="text-xs text-muted mt-0.5">
              {mode === "audit"
                ? "Share your website details \u2014 we\u2019ll send honest feedback within 24h"
                : "Fill out a quick brief \u2014 we\u2019ll reply within 24h"}
            </p>
          </div>
          <button
            onClick={close}
            className="w-8 h-8 rounded-full bg-foreground/5 hover:bg-foreground/10 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <svg className="w-4 h-4 text-foreground/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {sent ? (
          <div className="px-6 py-12 text-center">
            <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h4 className="text-lg font-bold mb-1">Message sent!</h4>
            <p className="text-sm text-muted mb-6">We&apos;ll get back to you within 24 hours.</p>
            <button
              onClick={close}
              className="h-10 px-6 rounded-full bg-foreground text-white text-sm font-semibold hover:bg-foreground/90 transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-6 pt-5 pb-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Name *</label>
                <input name="name" required placeholder="John Doe" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Email *</label>
                <input name="email" type="email" required placeholder="john@company.com" className={inputCls} />
              </div>
            </div>

            {mode === "project" ? (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Project type</label>
                    <select key={prefill.projectType ?? "pt"} name="projectType" defaultValue={prefill.projectType || projectTypes[0]} className={inputCls + " appearance-none cursor-pointer"}>
                      {projectTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Budget</label>
                    <select key={prefill.budget ?? "bg"} name="budget" defaultValue={prefill.budget || budgets[0]} className={inputCls + " appearance-none cursor-pointer"}>
                      {budgets.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Do you have a Figma design?</label>
                  <select name="figma" className={inputCls + " appearance-none cursor-pointer"}>
                    {figmaOptions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelCls}>Brief *</label>
                  <textarea
                    name="brief"
                    required
                    rows={3}
                    placeholder="Describe your project, goals, timeline..."
                    className={inputCls + " h-auto py-3 resize-none"}
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className={labelCls}>Website URL *</label>
                  <input name="website" type="url" required placeholder="https://yourwebsite.com" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>What&apos;s the main problem? *</label>
                  <select name="problem" required className={inputCls + " appearance-none cursor-pointer"}>
                    {siteProblems.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {error && <p className="text-xs text-red-500">{error}</p>}

            <button
              type="submit"
              disabled={sending}
              className="w-full h-11 rounded-full bg-foreground text-white text-sm font-semibold hover:bg-foreground/90 transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
            >
              {sending ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Sending...
                </>
              ) : (
                mode === "audit" ? "Send for audit" : "Send brief"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
