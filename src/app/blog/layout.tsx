import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Kodo",
  description:
    "Insights on web development, AI tools, and building for startups.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
