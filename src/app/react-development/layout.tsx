import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "React & Next.js Development Agency",
  description:
    "We build custom React and Next.js web apps for startups and SaaS — dashboards, integrations, and scalable interfaces in 3–5 weeks.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
