import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HubSpot Theme & Module Development | Kodo",
  description:
    "Custom HubSpot themes and modules built from your Figma design. Any layout, any functionality — delivered in days, not months.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
