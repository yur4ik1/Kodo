import type { Metadata } from "next";
import PrivacyView from "@/views/PrivacyView";
import { getDict, pageMetadata } from "@/i18n";

const m = getDict("en").privacy.meta;

export const metadata: Metadata = pageMetadata("en", "/privacy", m);

export default function Page() {
  return <PrivacyView locale="en" />;
}
