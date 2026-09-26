"use client";

import type { AnchorHTMLAttributes } from "react";
import { useSectionNav } from "@/hooks/useSectionNav";

/* Link to a homepage section (#work…) that also works from subpages. */
export default function SectionLink({
  hash,
  ...rest
}: { hash: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick">) {
  const { href, onClick } = useSectionNav();
  return <a href={href(hash)} onClick={onClick} {...rest} />;
}
