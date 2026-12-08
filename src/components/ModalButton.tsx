"use client";

import type { ButtonHTMLAttributes } from "react";
import { trackEvent } from "@/lib/analytics";
import { openContactModal } from "@/lib/site";

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "type"> & {
  projectType?: string;
  /** Analytics event fired before the modal opens: [action, params] */
  track?: [string, Record<string, string>?];
  magnetic?: boolean;
};

/* Any CTA that opens the contact modal - lets server components stay static. */
export default function ModalButton({ projectType, track, magnetic, children, ...rest }: Props) {
  return (
    <button
      type="button"
      data-magnetic={magnetic ? "" : undefined}
      {...rest}
      onClick={() => {
        if (track) trackEvent(track[0], track[1]);
        openContactModal({ projectType });
      }}
    >
      {children}
    </button>
  );
}
