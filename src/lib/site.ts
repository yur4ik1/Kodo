import type { IconName } from "@/components/Icon";

/* Shared, language-neutral site data. Visible text lives in src/i18n. */

export const CONTACT = {
  telegram: "https://t.me/yuriikachan",
  whatsapp: "https://wa.me/380675455731",
  linkedin: "https://www.linkedin.com/in/yurii-kachan-37919a224/",
  github: "https://github.com/yur4ik1",
  email: "yuriiklevets@gmail.com",
};

export const SOCIALS: { label: string; href: string; icon: IconName }[] = [
  { label: "Telegram", href: CONTACT.telegram, icon: "send" },
  { label: "WhatsApp", href: CONTACT.whatsapp, icon: "message-circle" },
  { label: "LinkedIn", href: CONTACT.linkedin, icon: "linkedin" },
];

/* Webflow, React, HubSpot — titles come from dict.chrome.services (same order) */
export const SERVICE_PAGES: { path: string; icon: IconName }[] = [
  { path: "/webflow-development", icon: "webflow" },
  { path: "/react-development", icon: "atom" },
  { path: "/hubspot-development", icon: "hubspot" },
];

export type ModalMode = "project" | "audit";

/** Opens the contact modal (ContactModal listens for this event). */
export function openContactModal(detail: { mode?: ModalMode; projectType?: string; budget?: string } = {}) {
  window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project", ...detail } }));
}
