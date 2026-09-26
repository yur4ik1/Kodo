"use client";

import { useEffect, useRef, useState } from "react";
import Icon, { type IconName } from "./Icon";
import { useDialog } from "@/hooks/useDialog";
import { trackEvent } from "@/lib/analytics";
import type { ModalMode } from "@/lib/site";

const TYPES = [
  "Landing page",
  "Multi-page site",
  "React app",
  "HubSpot theme",
  "HubSpot custom module",
  "Design + Development",
  "Custom project",
  "Not sure yet",
];
const BUDGETS = ["< $1,000", "$1,000 - $3,000", "$3,000 - $8,000", "$8,000+"];
const PROBLEMS = ["Slow loading", "Low conversions", "Outdated design", "Not mobile friendly", "Other"];

type Method = "email" | "whatsapp" | "telegram";
const METHODS: { id: Method; label: string; icon: IconName }[] = [
  { id: "email", label: "Email", icon: "mail" },
  { id: "whatsapp", label: "WhatsApp", icon: "message-circle" },
  { id: "telegram", label: "Telegram", icon: "send" },
];

type OpenDetail = { mode?: ModalMode; projectType?: string; budget?: string };

const label = "flex flex-col gap-2 text-[13px] font-medium text-muted";
const field =
  "w-full rounded-[18px] border border-haze/12 bg-canvas px-4 text-[16px] font-normal text-cream outline-none transition-[border-color] duration-[180ms] ease-[ease] focus:border-ember";
const legend = "mb-2.5 p-0 text-[13px] font-medium text-muted";
const chipBase =
  "min-h-10 cursor-pointer rounded-full border px-3.5 text-[14px] font-medium transition-[background-color,color,border-color] duration-[180ms] ease-[ease]";

function Chip({ on, onPick, children, className = "" }: { on: boolean; onPick: () => void; children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onPick}
      className={`${chipBase} ${on ? "border-ember bg-ember text-ember-ink" : "border-haze/12 bg-haze/4 text-soft"} ${className}`}
    >
      {children}
    </button>
  );
}

export default function ContactModal() {
  const [mode, setMode] = useState<ModalMode | null>(null);
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");
  const [problem, setProblem] = useState("");
  const [method, setMethod] = useState<Method>("email");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  /* Bumped on every open, so a request still in flight can't touch a newer session */
  const session = useRef(0);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const d: OpenDetail = (event as CustomEvent<OpenDetail>).detail ?? {};
      session.current++;
      setMode(d.mode === "audit" ? "audit" : "project");
      setType(d.projectType ?? "");
      setBudget(d.budget ?? "");
      setProblem("");
      setMethod("email");
      setSending(false);
      setSent(false);
      setErr("");
    };
    window.addEventListener("openContactModal", onOpen);
    return () => window.removeEventListener("openContactModal", onOpen);
  }, []);

  const open = mode !== null;
  const close = () => setMode(null);
  useDialog(open, dialogRef, backdropRef, close);

  if (!open) return null;

  const isAudit = mode === "audit";
  const switchMode = (m: ModalMode) => {
    setMode(m);
    setErr("");
  };
  const pick = (set: (v: string) => void, current: string, value: string) => () => {
    set(current === value ? "" : value);
    setErr("");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const fail = (msg: string) => setErr(msg);
    if (!v("name")) return fail("Please add your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) return fail("Please enter a valid email.");
    if (isAudit && !/\S+\.\S+/.test(v("website"))) return fail("Please add your website address.");
    if (!isAudit && !v("brief")) return fail("Please add a short brief.");
    if (method === "whatsapp" && !v("whatsapp")) return fail("Please add your WhatsApp number.");
    if (method === "telegram" && !v("telegram")) return fail("Please add your Telegram username.");

    const id = session.current;
    setSending(true);
    setErr("");
    const data: Record<string, string> = {
      mode,
      contactMethod: method,
      name: v("name"),
      email: v("email"),
      whatsapp: v("whatsapp"),
      telegram: v("telegram"),
      ...(isAudit
        ? { website: v("website"), problem }
        : { projectType: type, budget, brief: v("brief") }),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to send");
      trackEvent("form_submit", { mode, section: "contact_modal" });
      if (id === session.current) setSent(true);
    } catch {
      if (id === session.current) setErr("Something went wrong. Try emailing us directly.");
    } finally {
      if (id === session.current) setSending(false);
    }
  };

  const seg = (on: boolean) =>
    `h-10 flex-1 cursor-pointer rounded-full text-[14px] font-semibold transition-[background-color,color] duration-[180ms] ease-[ease] ${
      on ? "bg-cream text-ink" : "bg-transparent text-quiet"
    }`;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-3">
      <div
        ref={backdropRef}
        onClick={close}
        aria-hidden="true"
        className="absolute inset-0 bg-[rgba(10,7,6,.72)] backdrop-blur-[10px]"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="m-title"
        tabIndex={-1}
        data-lenis-prevent
        className="relative max-h-[calc(100dvh-24px)] w-full max-w-[580px] overflow-auto overscroll-contain rounded-[32px] border border-haze/10 bg-panel text-cream shadow-[0_40px_120px_-30px_rgba(0,0,0,.9)] outline-none"
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-6">
          <div className="min-w-0">
            <h2 id="m-title" className="text-[26px] font-semibold tracking-[-0.035em]">
              {isAudit ? "Get a free audit" : "Start a project"}
            </h2>
            <p className="mt-1.5 text-[14px] leading-normal text-pretty text-muted">
              {isAudit
                ? "Share your site. We’ll reply with what’s slowing it down and what to fix first."
                : "Tell us the goal. We’ll reply within 24 hours with a written scope and a fixed quote."}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="grid size-11 flex-none cursor-pointer place-items-center rounded-full border border-haze/12 bg-haze/5 text-cream transition-colors duration-[180ms] ease-[ease] hover:bg-haze/12"
          >
            <Icon name="x" className="size-[18px]" />
          </button>
        </div>

        <div role="group" aria-label="Request type" className="mx-6 mt-[18px] flex rounded-full border border-haze/8 bg-haze/5 p-1">
          <button type="button" aria-pressed={!isAudit} onClick={() => switchMode("project")} className={seg(!isAudit)}>
            Start a project
          </button>
          <button type="button" aria-pressed={isAudit} onClick={() => switchMode("audit")} className={seg(isAudit)}>
            Free audit
          </button>
        </div>

        {sent ? (
          <div role="status" className="flex flex-col items-center px-6 pt-11 pb-9 text-center">
            <span className="k-tile size-16 rounded-[22px] border-[rgba(255,130,70,.35)] bg-[linear-gradient(160deg,rgba(255,130,70,.3),rgba(255,106,43,.1))]">
              <Icon name="check" className="size-7" />
            </span>
            <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.02em]">Message sent</h3>
            <p className="mt-2 text-[15px] leading-normal text-muted">We’ll get back to you within 24 hours.</p>
            <button type="button" onClick={close} className="k-btn k-btn-cream mt-6 h-12 px-6 text-[15px]">
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5 px-6 pt-[22px] pb-6">
            <div className="flex flex-wrap gap-3">
              <label className={`${label} min-w-0 flex-[1_1_200px]`}>
                Name
                <input name="name" autoComplete="name" placeholder="John Doe" className={`${field} h-[50px]`} />
              </label>
              <label className={`${label} min-w-0 flex-[1_1_200px]`}>
                Work email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="john@company.com"
                  className={`${field} h-[50px]`}
                />
              </label>
            </div>

            {isAudit ? (
              <>
                <label className={label}>
                  Website
                  <input
                    name="website"
                    type="url"
                    inputMode="url"
                    placeholder="https://yourwebsite.com"
                    className={`${field} h-[50px]`}
                  />
                </label>
                <fieldset className="min-w-0">
                  <legend className={legend}>Main problem</legend>
                  <div className="flex flex-wrap gap-2">
                    {PROBLEMS.map((p) => (
                      <Chip key={p} on={problem === p} onPick={pick(setProblem, problem, p)}>
                        {p}
                      </Chip>
                    ))}
                  </div>
                </fieldset>
              </>
            ) : (
              <>
                <fieldset className="min-w-0">
                  <legend className={legend}>Project type</legend>
                  <div className="flex flex-wrap gap-2">
                    {TYPES.map((t) => (
                      <Chip key={t} on={type === t} onPick={pick(setType, type, t)}>
                        {t}
                      </Chip>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="min-w-0">
                  <legend className={legend}>Budget</legend>
                  <div className="flex flex-wrap gap-2">
                    {BUDGETS.map((b) => (
                      <Chip key={b} on={budget === b} onPick={pick(setBudget, budget, b)} className="tabular-nums">
                        {b}
                      </Chip>
                    ))}
                  </div>
                </fieldset>
                <label className={label}>
                  Brief
                  <textarea
                    name="brief"
                    rows={4}
                    placeholder="Goals, audience, links, whether you have Figma or need UI/UX, timeline, must-have pages or integrations…"
                    className={`${field} min-h-[120px] resize-y py-3.5 leading-normal`}
                  />
                </label>
              </>
            )}

            <fieldset className="min-w-0">
              <legend className={legend}>Preferred contact</legend>
              <div className="flex flex-wrap gap-2">
                {METHODS.map((m) => {
                  const on = method === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setMethod(m.id)}
                      className={`${chipBase} inline-flex items-center gap-2 ${
                        on ? "border-cream bg-cream text-ink" : "border-haze/12 bg-haze/4 text-soft"
                      }`}
                    >
                      <Icon name={m.icon} className="size-[15px]" />
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            {method === "whatsapp" && (
              <label className={label}>
                WhatsApp number
                <input name="whatsapp" type="tel" autoComplete="tel" placeholder="+1 234 567 8900" className={`${field} h-[50px]`} />
              </label>
            )}
            {method === "telegram" && (
              <label className={label}>
                Telegram username
                <input name="telegram" placeholder="@username" className={`${field} h-[50px]`} />
              </label>
            )}

            {err && (
              <p role="alert" className="text-[14px] text-[#ffb49c]">
                {err}
              </p>
            )}
            <button type="submit" disabled={sending} className="k-btn k-btn-sun flex h-[54px] text-[16px]">
              {sending ? "Sending…" : isAudit ? "Send for audit" : "Send brief"}
            </button>
            <p className="-mt-1.5 text-center text-[13px] text-subtle">
              First reply within 24 hours on business days. No calls required.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
