"use client";

import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "@/components/LocaleProvider";
import { localePath } from "@/i18n/config";

/* Homepage section links (#work, #faq…) in the current language. On the
   homepage they stay plain anchors; from subpages they navigate to
   "/#section" (or "/uk#section") and Next.js scrolls once it has rendered. */
export function useSectionNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale } = useLocale();
  const home = localePath(locale, "/");
  const isHome = pathname === home;

  const href = useCallback((hash: string) => (isHome ? hash : `${home}${hash}`), [isHome, home]);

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
        router.push(`${home}${hash}`);
      }
    },
    [isHome, home, router]
  );

  return { isHome, home, href, onClick };
}
