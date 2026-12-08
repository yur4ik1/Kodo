import type { Metadata } from "next";
import ServiceView, { SERVICE_PATH } from "@/views/ServiceView";
import { getDict, pageMetadata } from "@/i18n";

const m = getDict("en").ai.meta;

export const metadata: Metadata = pageMetadata("en", SERVICE_PATH.ai, m);

export default function Page() {
  return <ServiceView locale="en" id="ai" />;
}
