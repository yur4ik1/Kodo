import type { Metadata } from "next";
import ServiceView, { SERVICE_PATH } from "@/views/ServiceView";
import { getDict, pageMetadata } from "@/i18n";

const m = getDict("uk").mobile.meta;

export const metadata: Metadata = pageMetadata("uk", SERVICE_PATH.mobile, m);

export default function Page() {
  return <ServiceView locale="uk" id="mobile" />;
}
