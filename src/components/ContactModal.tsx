"use client";

import { useEffect, useRef, useState } from "react";
import Icon, { type IconName } from "./Icon";
import { useLocale } from "./LocaleProvider";
import { useDialog } from "@/hooks/useDialog";
import { trackEvent } from "@/lib/analytics";

/* Option values stay English (they reach the Telegram notification as-is);
   visible labels come from dict.chrome.modal in the same order. */
const TYPES = [
  "AI agent or automation",
  "AI feature in a product",
  "Mobile app",
  "React app",
  "Webflow site",
  "HubSpot",
  "Not sure yet",
];
const BUDGETS = ["< $1,000", "$1,000 - $3,000", "$3,000 - $8,000", "$8,000+"];

type Method = "email" | "whatsapp" | "telegram";
const METHODS: { id: Method; icon: IconName }[] = [
  { id: "email", icon: "mail" },
  { id: "whatsapp", icon: "message-circle" },
  { id: "telegram", icon: "send" },
];

type OpenDetail = { projectType?: string };

const label = "flex flex-col gap-2 text-[13px] font-medium text-muted";
const field =
  "w-full rounded-[12px] border border-line/22 bg-transparent px-4 text-[16px] font-normal text-fg outline-none transition-[border-color] duration-[180ms] ease-[ease] focus:border-accent";
const legend = "mb-2.5 p-0 text-[13px] font-medium text-muted";
const chipBase =
  "min-h-10 cursor-pointer rounded-full border px-3.5 text-[14px] font-medium transition-[background-color,color,border-color] duration-[180ms] ease-[ease]";

function Chip({ on, onPick, children, className = "" }: { on: boolean; onPick: () => void; children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onPick}
      className={`${chipBase} ${on ? "border-ink bg-ink text-on-ink" : "border-line/22 text-fg hover:border-line"} ${className}`}
    >
      {children}
    </button>
  );
}

export default function ContactModal() {
  const m = useLocale().t.modal;
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");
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
      setOpen(true);
      setType(d.projectType ?? "");
      setBudget("");
      setMethod("email");
      setSending(false);
      setSent(false);
      setErr("");
    };
    window.addEventListener("openContactModal", onOpen);
    return () => window.removeEventListener("openContactModal", onOpen);
  }, []);

  const close = () => setOpen(false);
  useDialog(open, dialogRef, backdropRef, close);

  if (!open) return null;

  const pick = (set: (v: string) => void, current: string, value: string) => () => {
    set(current === value ? "" : value);
    setErr("");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const fail = (msg: string) => setErr(msg);
    if (!v("name")) return fail(m.errors.name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) return fail(m.errors.email);
    if (!v("brief")) return fail(m.errors.brief);
    if (method === "whatsapp" && !v("whatsapp")) return fail(m.errors.whatsapp);
    if (method === "telegram" && !v("telegram")) return fail(m.errors.telegram);

    const id = session.current;
    setSending(true);
    setErr("");
    const data: Record<string, string> = {
      mode: "project",
      contactMethod: method,
      name: v("name"),
      email: v("email"),
      whatsapp: v("whatsapp"),
      telegram: v("telegram"),
      projectType: type,
      budget,
      brief: v("brief"),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to send");
      trackEvent("form_submit", { mode: "project", section: "contact_modal" });
      if (id === session.current) setSent(true);
    } catch {
      if (id === session.current) setErr(m.errors.server);
    } finally {
      if (id === session.current) setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-3">
      <div
        ref={backdropRef}
        onClick={close}
        aria-hidden="true"
        className="absolute inset-0 bg-[rgba(19,25,34,.28)] backdrop-blur-[6px]"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="m-title"
        tabIndex={-1}
        data-lenis-prevent
        className="relative max-h-[calc(100dvh-24px)] w-full max-w-[580px] overflow-auto overscroll-contain rounded-[20px] border border-line/12 bg-canvas text-fg shadow-[0_30px_90px_-30px_rgba(19,25,34,.3)] outline-none"
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-6">
          <div className="min-w-0">
            <h2 id="m-title" className="text-[28px] font-medium tracking-[-0.03em]">
              {m.title}
            </h2>
            <p className="mt-2 text-[15px] leading-normal text-pretty text-muted">
              {m.sub}
            </p>
          </div>
          <button
            type="button"
            aria-label={m.close}
            onClick={close}
            className="grid size-11 flex-none cursor-pointer place-items-center rounded-full border border-line/22 text-fg transition-colors duration-[180ms] ease-[ease] hover:border-line"
          >
            <Icon name="x" className="size-[18px]" />
          </button>
        </div>


        {sent ? (
          <div role="status" className="flex flex-col items-center px-6 pt-11 pb-9 text-center">
            <span className="grid size-14 place-items-center rounded-full border border-line/22 text-accent">
              <Icon name="check" className="size-6" />
            </span>
            <h3 className="mt-5 text-[22px] font-medium tracking-[-0.02em]">{m.sentTitle}</h3>
            <p className="mt-2 text-[15px] leading-normal text-muted">{m.sentText}</p>
            <button type="button" onClick={close} className="k-btn k-btn-ghost mt-6 h-12 px-6 text-[15px]">
              {m.close}
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5 px-6 pt-6 pb-6">
            <div className="flex flex-wrap gap-3">
              <label className={`${label} min-w-0 flex-[1_1_200px]`}>
                {m.name}
                <input name="name" autoComplete="name" placeholder={m.namePh} className={`${field} h-[50px]`} />
              </label>
              <label className={`${label} min-w-0 flex-[1_1_200px]`}>
                {m.email}
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={m.emailPh}
                  className={`${field} h-[50px]`}
                />
              </label>
            </div>

            <fieldset className="min-w-0">
              <legend className={legend}>{m.type}</legend>
              <div className="flex flex-wrap gap-2">
                {TYPES.map((t, i) => (
                  <Chip key={t} on={type === t} onPick={pick(setType, type, t)}>
                    {m.types[i]}
                  </Chip>
                ))}
              </div>
            </fieldset>
            <fieldset className="min-w-0">
              <legend className={legend}>{m.budget}</legend>
              <div className="flex flex-wrap gap-2">
                {BUDGETS.map((b, i) => (
                  <Chip key={b} on={budget === b} onPick={pick(setBudget, budget, b)} className="tabular-nums">
                    {m.budgets[i]}
                  </Chip>
                ))}
              </div>
            </fieldset>
            <label className={label}>
              {m.brief}
              <textarea
                name="brief"
                rows={4}
                placeholder={m.briefPh}
                className={`${field} min-h-[120px] resize-y py-3.5 leading-normal`}
              />
            </label>

            <fieldset className="min-w-0">
              <legend className={legend}>{m.contact}</legend>
              <div className="flex flex-wrap gap-2">
                {METHODS.map((c, i) => {
                  const on = method === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setMethod(c.id)}
                      className={`${chipBase} inline-flex items-center gap-2 ${
                        on ? "border-ink bg-ink text-on-ink" : "border-line/22 text-fg hover:border-line"
                      }`}
                    >
                      <Icon name={c.icon} className="size-[15px]" />
                      {m.methods[i]}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            {method === "whatsapp" && (
              <label className={label}>
                {m.whatsapp}
                <input name="whatsapp" type="tel" autoComplete="tel" placeholder={m.whatsappPh} className={`${field} h-[50px]`} />
              </label>
            )}
            {method === "telegram" && (
              <label className={label}>
                {m.telegram}
                <input name="telegram" placeholder={m.telegramPh} className={`${field} h-[50px]`} />
              </label>
            )}

            {err && (
              <p role="alert" className="text-[14px] text-[#b42318]">
                {err}
              </p>
            )}
            <button type="submit" disabled={sending} className="k-btn k-btn-primary flex h-[54px] text-[16px]">
              {sending ? m.sending : m.send}
            </button>
            <p className="-mt-1.5 text-center text-[13px] text-muted">{m.note}</p>
          </form>
        )}
      </div>
    </div>
  );
}
