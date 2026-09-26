import type { Metadata } from "next";
import PrivacyView from "@/views/PrivacyView";
import { getDict, pageMetadata } from "@/i18n";

const m = getDict("uk").privacy.meta;

export const metadata: Metadata = pageMetadata("uk", "/privacy", m);

export default function Page() {
  return <PrivacyView locale="uk" />;
}
