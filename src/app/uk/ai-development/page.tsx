import type { Metadata } from "next";
import ServiceView, { SERVICE_PATH } from "@/views/ServiceView";
import { getDict, pageMetadata } from "@/i18n";

const m = getDict("uk").ai.meta;

export const metadata: Metadata = pageMetadata("uk", SERVICE_PATH.ai, m);

export default function Page() {
  return <ServiceView locale="uk" id="ai" />;
}
