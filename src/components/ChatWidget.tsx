"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import { trackEvent } from "@/lib/analytics";

type ContactMethod = "email" | "whatsapp" | "telegram";

interface Message {
  from: "bot" | "user";
  text: string;
}

const SERVICES = [
  { id: "webflow", label: "Webflow site" },
  { id: "react", label: "React / Next.js app" },
  { id: "hubspot", label: "HubSpot theme or module" },
  { id: "design", label: "Design + Development" },
  { id: "unsure", label: "Not sure yet" },
];

const BUDGETS: Record<string, { id: string; label: string }[]> = {
  webflow: [
    { id: "< $1,000", label: "Under $1,000" },
    { id: "$1,000 – $3,000", label: "$1,000 – $3,000" },
    { id: "$3,000+", label: "$3,000+" },
  ],
  react: [
    { id: "$3,000 – $5,000", label: "$3,000 – $5,000" },
    { id: "$5,000 – $10,000", label: "$5,000 – $10,000" },
    { id: "$10,000+", label: "$10,000+" },
  ],
  hubspot: [
    { id: "< $1,000", label: "Under $1,000" },
    { id: "$1,000 – $3,000", label: "$1,000 – $3,000" },
    { id: "$3,000+", label: "$3,000+" },
  ],
  design: [
    { id: "$1,000 – $3,000", label: "$1,000 – $3,000" },
    { id: "$3,000 – $8,000", label: "$3,000 – $8,000" },
    { id: "$8,000+", label: "$8,000+" },
  ],
  unsure: [
    { id: "< $1,000", label: "Under $1,000" },
    { id: "$1,000 – $3,000", label: "$1,000 – $3,000" },
    { id: "$3,000 – $8,000", label: "$3,000 – $8,000" },
    { id: "$8,000+", label: "$8,000+" },
  ],
};

const TIMELINES = [
  { id: "asap", label: "ASAP" },
  { id: "2-weeks", label: "In 2 weeks" },
  { id: "1-month", label: "In a month" },
  { id: "flexible", label: "Flexible" },
];

const CONTACT_METHODS: { id: ContactMethod; label: string }[] = [
  { id: "email", label: "📧 Email" },
  { id: "whatsapp", label: "💬 WhatsApp" },
  { id: "telegram", label: "✈️ Telegram" },
];

type Step =
  | "welcome"
  | "service"
  | "budget"
  | "timeline"
  | "brief"
  | "name"
  | "email"
  | "contact-method"
  | "contact-detail"
  | "sending"
  | "done";

const BOT_QUESTIONS: Partial<Record<Step, string>> = {
  service: "What kind of project are you looking for?",
  budget: "What's your estimated budget?",
  timeline: "When do you need it done?",
  brief: "Tell us a bit about your project - what are you building and what's the goal?",
  name: "What's your name?",
  email: "And your email?",
  "contact-method": "How would you prefer us to reach you?",
  "contact-detail": "",
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("welcome");
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [brief, setBrief] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contactMethod, setContactMethod] = useState<ContactMethod>("email");
  const [contactDetail, setContactDetail] = useState("");

  const chatBodyRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const [showBubble, setShowBubble] = useState(false);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      if (chatBodyRef.current) {
        chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
      }
    });
  }, []);

  const addBotMessage = useCallback(
    (text: string) => {
      setTyping(true);
      scrollToBottom();
      setTimeout(() => {
        setTyping(false);
        setMessages((prev) => [...prev, { from: "bot", text }]);
        scrollToBottom();
      }, 600 + Math.random() * 400);
    },
    [scrollToBottom]
  );

  const addUserMessage = useCallback(
    (text: string) => {
      setMessages((prev) => [...prev, { from: "user", text }]);
      scrollToBottom();
    },
    [scrollToBottom]
  );

  useEffect(() => {
    if (open && step === "welcome" && messages.length === 0) {
      setTimeout(() => {
        addBotMessage("Hey! 👋 I'm here to help you get started. Let's put together a quick brief - it'll take under a minute.");
        setTimeout(() => {
          setStep("service");
          addBotMessage(BOT_QUESTIONS.service!);
        }, 1200);
      }, 300);
    }
  }, [open, step, messages.length, addBotMessage]);

  useEffect(() => {
    if (open && panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { scale: 0.9, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.6)" }
      );
    }
  }, [open]);

  useEffect(() => {
    if (!open && fabRef.current) {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 8 });
      tl.to(fabRef.current, { scale: 1.1, duration: 0.3, ease: "power2.out" })
        .to(fabRef.current, { scale: 1, duration: 0.3, ease: "power2.in" });
      return () => { tl.kill(); };
    }
  }, [open]);

  // Proactive bubble after 30 seconds
  useEffect(() => {
    if (open) { setShowBubble(false); return; }
    const timer = setTimeout(() => setShowBubble(true), 30000);
    return () => clearTimeout(timer);
  }, [open]);

  const handleClose = () => {
    if (panelRef.current) {
      gsap.to(panelRef.current, {
        scale: 0.9,
        opacity: 0,
        y: 20,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => setOpen(false),
      });
    } else {
      setOpen(false);
    }
  };

  const handleSelectOption = (stepName: Step, label: string, value: string) => {
    addUserMessage(label);

    setTimeout(() => {
      switch (stepName) {
        case "service":
          setService(value);
          setStep("budget");
          addBotMessage(BOT_QUESTIONS.budget!);
          break;
        case "budget":
          setBudget(value);
          setStep("timeline");
          addBotMessage(BOT_QUESTIONS.timeline!);
          break;
        case "timeline":
          setTimeline(value);
          setStep("brief");
          addBotMessage(BOT_QUESTIONS.brief!);
          break;
        case "contact-method":
          setContactMethod(value as ContactMethod);
          if (value === "email") {
            handleSubmit(value as ContactMethod, "");
          } else {
            setStep("contact-detail");
            addBotMessage(
              value === "whatsapp"
                ? "What's your WhatsApp number?"
                : "What's your Telegram username?"
            );
          }
          break;
      }
    }, 300);
  };

  const handleTextSubmit = () => {
    const val = inputValue.trim();
    if (!val) return;

    addUserMessage(val);
    setInputValue("");

    setTimeout(() => {
      switch (step) {
        case "brief":
          setBrief(val);
          setStep("name");
          addBotMessage(BOT_QUESTIONS.name!);
          break;
        case "name":
          setName(val);
          setStep("email");
          addBotMessage(BOT_QUESTIONS.email!);
          break;
        case "email":
          setEmail(val);
          setStep("contact-method");
          addBotMessage(BOT_QUESTIONS["contact-method"]!);
          break;
        case "contact-detail":
          setContactDetail(val);
          handleSubmit(contactMethod, val);
          break;
      }
    }, 300);
  };

  const handleSubmit = async (method: ContactMethod, detail: string) => {
    setStep("sending");
    addBotMessage("Sending your brief... ✨");

    const serviceLabel = SERVICES.find((s) => s.id === service)?.label || service;
    const payload: Record<string, string> = {
      mode: "project",
      name,
      email,
      contactMethod: method,
      projectType: serviceLabel,
      budget,
      brief: `${brief}\n\nTimeline: ${timeline}`,
    };
    if (method === "whatsapp") payload.whatsapp = detail;
    if (method === "telegram") payload.telegram = detail;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      trackEvent("chat_brief_submitted", { service: serviceLabel });
      setTimeout(() => {
        setStep("done");
        addBotMessage("All done! 🎉 We'll get back to you within 24 hours. Talk soon!");
      }, 500);
    } catch {
      addBotMessage("Oops, something went wrong. Try emailing us at yuriiklevets@gmail.com");
      setStep("done");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleTextSubmit();
    }
  };

  const resetChat = () => {
    setMessages([]);
    setStep("welcome");
    setService("");
    setBudget("");
    setTimeline("");
    setBrief("");
    setName("");
    setEmail("");
    setContactMethod("email");
    setContactDetail("");
    setInputValue("");
  };

  const isTextStep = step === "brief" || step === "name" || step === "email" || step === "contact-detail";
  const placeholder =
    step === "brief"
      ? "Describe your project..."
      : step === "name"
        ? "Your name"
        : step === "email"
          ? "your@email.com"
          : step === "contact-detail"
            ? contactMethod === "whatsapp"
              ? "+1 234 567 8900"
              : "@username"
            : "";

  return (
    <>
      {!open && (
        <div className="fixed bottom-6 right-6 z-[9990] flex items-end gap-3">
          {showBubble && (
            <div
              className="bg-white rounded-2xl shadow-lg border border-border px-4 py-3 max-w-[200px] relative mb-1"
              style={{ animation: "fadeSlideIn 0.4s ease" }}
            >
              <button
                onClick={() => setShowBubble(false)}
                className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-foreground/10 flex items-center justify-center hover:bg-foreground/20 transition-colors cursor-pointer"
                aria-label="Dismiss"
              >
                <svg className="w-2.5 h-2.5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <p className="text-sm font-medium text-foreground">Need help choosing a plan? 💬</p>
            </div>
          )}
          <button
            ref={fabRef}
            onClick={() => { setOpen(true); setShowBubble(false); trackEvent("chat_widget_opened"); }}
            className="flex-none w-14 h-14 rounded-full bg-accent text-white shadow-lg shadow-accent/30 flex items-center justify-center hover:shadow-xl hover:shadow-accent/40 transition-shadow cursor-pointer"
            aria-label="Open chat"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </button>
        </div>
      )}

      {open && (
        <div
          ref={panelRef}
          className="fixed bottom-6 right-6 z-[9990] w-[380px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-3rem)] rounded-2xl bg-card border border-border shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-foreground text-white rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center text-sm font-bold">K</div>
              <div>
                <p className="text-sm font-semibold leading-tight">Kodo</p>
                <p className="text-[11px] text-white/50 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  Usually replies instantly
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close chat"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div ref={chatBodyRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scroll-smooth">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2.5 text-sm leading-relaxed animate-[fadeSlideIn_0.3s_ease-out] ${
                    msg.from === "user"
                      ? "bg-accent text-white rounded-2xl rounded-br-md"
                      : "bg-surface text-foreground rounded-2xl rounded-bl-md"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="bg-surface rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-muted/40 animate-[bounce_1s_infinite_0ms]" />
                  <span className="w-2 h-2 rounded-full bg-muted/40 animate-[bounce_1s_infinite_150ms]" />
                  <span className="w-2 h-2 rounded-full bg-muted/40 animate-[bounce_1s_infinite_300ms]" />
                </div>
              </div>
            )}

            {!typing && step === "service" && (
              <div className="flex flex-col gap-2 animate-[fadeSlideIn_0.3s_ease-out]">
                {SERVICES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => handleSelectOption("service", s.label, s.id)}
                    className="self-start px-4 py-2 rounded-full border border-accent/30 text-sm font-medium text-accent hover:bg-accent hover:text-white transition-all cursor-pointer"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}

            {!typing && step === "budget" && (
              <div className="flex flex-wrap gap-2 animate-[fadeSlideIn_0.3s_ease-out]">
                {(BUDGETS[service] || BUDGETS.unsure).map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleSelectOption("budget", b.label, b.id)}
                    className="px-4 py-2 rounded-full border border-accent/30 text-sm font-medium text-accent hover:bg-accent hover:text-white transition-all cursor-pointer"
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            )}

            {!typing && step === "timeline" && (
              <div className="flex flex-wrap gap-2 animate-[fadeSlideIn_0.3s_ease-out]">
                {TIMELINES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => handleSelectOption("timeline", t.label, t.id)}
                    className="px-4 py-2 rounded-full border border-accent/30 text-sm font-medium text-accent hover:bg-accent hover:text-white transition-all cursor-pointer"
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            )}

            {!typing && step === "contact-method" && (
              <div className="flex flex-wrap gap-2 animate-[fadeSlideIn_0.3s_ease-out]">
                {CONTACT_METHODS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => handleSelectOption("contact-method", m.label, m.id)}
                    className="px-4 py-2 rounded-full border border-accent/30 text-sm font-medium text-accent hover:bg-accent hover:text-white transition-all cursor-pointer"
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            )}

            {!typing && step === "done" && (
              <div className="flex justify-center pt-2 animate-[fadeSlideIn_0.3s_ease-out]">
                <button
                  onClick={() => { resetChat(); setOpen(true); }}
                  className="px-5 py-2 rounded-full border border-border text-sm font-medium text-muted hover:text-foreground hover:border-foreground/30 transition-all cursor-pointer"
                >
                  Start a new conversation
                </button>
              </div>
            )}
          </div>

          {isTextStep && (
            <div className="border-t border-border px-4 py-3 bg-card">
              <div className="flex items-end gap-2">
                {step === "brief" ? (
                  <textarea
                    ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    rows={2}
                    className="flex-1 resize-none rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted/50 outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all"
                    autoFocus
                  />
                ) : (
                  <input
                    ref={inputRef as React.RefObject<HTMLInputElement>}
                    type={step === "email" ? "email" : "text"}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    className="flex-1 h-10 rounded-xl border border-border bg-surface px-4 text-sm text-foreground placeholder:text-muted/50 outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all"
                    autoFocus
                  />
                )}
                <button
                  onClick={handleTextSubmit}
                  disabled={!inputValue.trim()}
                  className="flex-none w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center hover:bg-accent/90 disabled:opacity-40 transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
