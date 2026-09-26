"use client";

import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";

/* Homepage section links (#work, #pricing…). On the homepage they stay plain
   anchors; from subpages they navigate to "/#section" and Next.js scrolls to
   the section once the homepage has rendered. */
export function useSectionNav() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const href = useCallback((hash: string) => (isHome ? hash : `/${hash}`), [isHome]);

  /** before: runs first (e.g. closing the mobile menu); the scroll waits for it. */
  const onClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, before?: () => void) => {
      const hash = e.currentTarget.hash;
      if (isHome && !before) return;
      e.preventDefault();
      before?.();
      if (isHome) {
        requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }));
      } else {
        router.push(`/${hash}`);
      }
    },
    [isHome, router]
  );

  return { isHome, href, onClick };
}
