import type { Metadata } from "next";
import AboutView from "@/views/AboutView";
import { getDict, pageMetadata } from "@/i18n";

const m = getDict("uk").about.meta;

export const metadata: Metadata = pageMetadata("uk", "/about", { ...m, absoluteTitle: true });

export default function Page() {
  return <AboutView locale="uk" />;
}
