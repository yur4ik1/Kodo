import type { IconName } from "@/components/Icon";

/* Shared site data: contact channels, service pages and the homepage FAQ. */

export const CONTACT = {
  telegram: "https://t.me/yur4ik_69",
  whatsapp: "https://wa.me/380675455731",
  linkedin: "https://www.linkedin.com/in/yurii-kachan-37919a224/",
  email: "yuriiklevets@gmail.com",
};

export const SOCIALS: { label: string; href: string; icon: IconName }[] = [
  { label: "Telegram", href: CONTACT.telegram, icon: "send" },
  { label: "WhatsApp", href: CONTACT.whatsapp, icon: "message-circle" },
  { label: "LinkedIn", href: CONTACT.linkedin, icon: "linkedin" },
];

export const SERVICE_PAGES: { href: string; title: string; sub: string; icon: IconName }[] = [
  { href: "/webflow-development", title: "Webflow Websites", sub: "For fast launch", icon: "webflow" },
  { href: "/react-development", title: "Custom React Apps", sub: "For scale", icon: "atom" },
  { href: "/hubspot-development", title: "HubSpot Themes & Modules", sub: "HubSpot", icon: "hubspot" },
];

export const HOME_FAQ: { q: string; a: string }[] = [
  {
    q: "Do I need a finished design file (e.g. Figma) to start?",
    a: "No. We offer full turnkey design and development, from goals and references through UI/UX and build, or implementation only when your Figma or other handoff is already approved. Scope, timeline and revision rounds are fixed in writing before work begins.",
  },
  {
    q: "How much does a website cost?",
    a: "A landing page starts at $500, a multi-page site from $1,000, React apps from $3,000. We send a clear quote within 24 hours after you describe your project.",
  },
  {
    q: "How long does it take?",
    a: "Landing page: 7-10 days. Multi-page site: 2-3 weeks. React app: 3-5 weeks. We always agree on a deadline upfront.",
  },
  {
    q: "How do design and development work together?",
    a: "We scope UI/UX and engineering as one roadmap. Hire us for a full turnkey engagement, or for development only when your design is ready. Deliverables and revision rounds are agreed before kickoff, with no surprise add-ons.",
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes. We have monthly retainer plans for updates, improvements and new features.",
  },
  {
    q: "How do we communicate during the project?",
    a: "Via Notion and Loom updates. You always know what is happening without scheduling calls.",
  },
];

export type ModalMode = "project" | "audit";

/** Opens the contact modal (ContactModal listens for this event). */
export function openContactModal(detail: { mode?: ModalMode; projectType?: string; budget?: string } = {}) {
  window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project", ...detail } }));
}
