import type { Metadata } from "next";
import HomeView from "@/views/HomeView";
import { getDict, pageMetadata } from "@/i18n";

const m = getDict("en").home.meta;

export const metadata: Metadata = pageMetadata("en", "/", {
  title: m.title,
  description: m.description,
  ogDescription: m.ogDescription,
  absoluteTitle: true,
});

export default function Page() {
  return <HomeView locale="en" />;
}
