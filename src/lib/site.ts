import type { IconName } from "@/components/Icon";

/* Shared, language-neutral site data. Visible text lives in src/i18n. */

export const CONTACT = {
  telegram: "https://t.me/yuriikachan",
  whatsapp: "https://wa.me/380675455731",
  linkedin: "https://www.linkedin.com/in/yuriikachan",
  github: "https://github.com/yur4ik1",
  email: "yuriiklevets@gmail.com",
};

export const SOCIALS: { label: string; href: string; icon: IconName }[] = [
  { label: "Telegram", href: CONTACT.telegram, icon: "send" },
  { label: "WhatsApp", href: CONTACT.whatsapp, icon: "message-circle" },
  { label: "LinkedIn", href: CONTACT.linkedin, icon: "linkedin" },
];

/* AI, Mobile, React, Webflow, HubSpot — titles come from dict.chrome.services (same order) */
export const SERVICE_PAGES: { path: string; icon: IconName }[] = [
  { path: "/ai-development", icon: "sparkles" },
  { path: "/mobile-app-development", icon: "send" },
  { path: "/react-development", icon: "atom" },
  { path: "/webflow-development", icon: "webflow" },
  { path: "/hubspot-development", icon: "hubspot" },
];

/** Opens the contact modal (ContactModal listens for this event). */
export function openContactModal(detail: { projectType?: string } = {}) {
  window.dispatchEvent(new CustomEvent("openContactModal", { detail }));
}
