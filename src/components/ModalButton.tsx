"use client";

import type { ButtonHTMLAttributes } from "react";
import { trackEvent } from "@/lib/analytics";
import { openContactModal, type ModalMode } from "@/lib/site";

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "type"> & {
  mode?: ModalMode;
  projectType?: string;
  budget?: string;
  /** Analytics event fired before the modal opens: [action, params] */
  track?: [string, Record<string, string>?];
  magnetic?: boolean;
};

/* Any CTA that opens the contact modal — lets server components stay static. */
export default function ModalButton({ mode = "project", projectType, budget, track, magnetic, children, ...rest }: Props) {
  return (
    <button
      type="button"
      data-magnetic={magnetic ? "" : undefined}
      {...rest}
      onClick={() => {
        if (track) trackEvent(track[0], track[1]);
        openContactModal({ mode, projectType, budget });
      }}
    >
      {children}
    </button>
  );
}
