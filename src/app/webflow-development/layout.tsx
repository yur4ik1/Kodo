import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Webflow Development Agency for Startups",
  description:
    "We build pixel-perfect Webflow sites from Figma — landing pages in 7 days, multi-page sites in 2 weeks. Fast, clean, SEO-ready.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
