"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { trackEvent } from "@/lib/analytics";

const projectTypes = [
  "Landing page",
  "Multi-page site",
  "React app",
  "HubSpot theme",
  "HubSpot custom module",
  "Design + Development",
  "Custom project",
  "Not sure yet",
];

const budgets = [
  "< $1,000",
  "$1,000 - $3,000",
  "$3,000 - $8,000",
  "$8,000+",
];

const siteProblems = [
  "Slow loading",
  "Low conversions",
  "Outdated design",
  "Not mobile friendly",
  "Other",
];

type ModalMode = "project" | "audit";
type ContactMethod = "email" | "whatsapp" | "telegram";

const contactMethods: { id: ContactMethod; label: string; icon: React.ReactNode }[] = [
  {
    id: "email",
    label: "Email",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    id: "telegram",
    label: "Telegram",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
];

export default function ContactModal() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ModalMode>("project");
  const [prefill, setPrefill] = useState<{ projectType?: string; budget?: string }>({});
  const [contactMethod, setContactMethod] = useState<ContactMethod>("email");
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
      setContactMethod("email");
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

    gsap.fromTo(overlay, { backdropFilter: "blur(0px)", background: "rgba(28,25,23,0)" }, { backdropFilter: "blur(12px)", background: "rgba(28,25,23,0.35)", duration: 0.35, ease: "power2.out" });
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
      background: "rgba(28,25,23,0)",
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
    const data: Record<string, string> = { mode, contactMethod };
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
                ? "Share your website details - we\u2019ll send honest feedback within 24h"
                : "Tell us if you need turnkey design + build or dev from Figma/handoff - we reply within 24h"}
            </p>
          </div>
          <button
            onClick={close}
            className="shrink-0 w-9 h-9 rounded-full bg-foreground/5 hover:bg-foreground/10 flex items-center justify-center transition-colors cursor-pointer"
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
              className="h-10 px-6 rounded-full btn--gold text-sm font-semibold transition-all cursor-pointer"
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
                  <label className={labelCls}>Brief *</label>
                  <textarea
                    name="brief"
                    required
                    rows={3}
                    placeholder="Goals, audience, links/references, whether you have Figma or need UI/UX, timeline, must-have pages or integrations..."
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

            <div>
              <label className={labelCls}>Preferred way to reach you</label>
              <div className="flex gap-2">
                {contactMethods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setContactMethod(m.id)}
                    className={`flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                      contactMethod === m.id
                        ? "bg-accent text-accent-foreground border-accent"
                        : "bg-surface text-foreground/70 border-border hover:border-foreground/20"
                    }`}
                  >
                    {m.icon}
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {contactMethod === "whatsapp" && (
              <div className="animate-[fadeIn_0.2s_ease-out]">
                <label className={labelCls}>WhatsApp number *</label>
                <input
                  name="whatsapp"
                  type="tel"
                  required
                  placeholder="+1 234 567 8900"
                  className={inputCls}
                />
              </div>
            )}

            {contactMethod === "telegram" && (
              <div className="animate-[fadeIn_0.2s_ease-out]">
                <label className={labelCls}>Telegram username *</label>
                <input
                  name="telegram"
                  required
                  placeholder="@username"
                  className={inputCls}
                />
              </div>
            )}

            {error && <p className="text-xs text-red-500">{error}</p>}

            <button
              type="submit"
              disabled={sending}
              className="w-full h-11 rounded-full btn--gold text-sm font-semibold transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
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
