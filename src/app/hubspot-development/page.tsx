import type { Metadata } from "next";
import ServiceView, { SERVICE_PATH } from "@/views/ServiceView";
import { getDict, pageMetadata } from "@/i18n";

const m = getDict("en").hubspot.meta;

export const metadata: Metadata = pageMetadata("en", SERVICE_PATH.hubspot, m);

export default function Page() {
  return <ServiceView locale="en" id="hubspot" />;
}
