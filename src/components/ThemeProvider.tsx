"use client";

import { createContext, useContext, useLayoutEffect, useMemo, useState } from "react";

/** Light / auto disabled - only `"dark"` is used. */
export type ThemePreference = "dark";

export type ResolvedTheme = "dark";

type ThemeContextValue = {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  /** No-op while light theme is disabled */
  setPreference: (p: "dark") => void;
  cyclePreference: () => void;
  mounted: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/*
const PREF_KEY = "kodo-theme-pref";
const LEGACY_KEY = "kodo-theme";
const PREF_CYCLE: ThemePreference[] = ["auto", "light", "dark"];

export function resolveHourTheme(date = new Date()): ResolvedTheme {
  const h = date.getHours();
  return h >= 7 && h < 20 ? "light" : "dark";
}
*/

function applyThemeClass() {
  document.documentElement.classList.add("dark");
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useLayoutEffect(() => {
    setMounted(true);
    applyThemeClass();
  }, []);

  const value = useMemo(
    () => ({
      preference: "dark" as const,
      resolvedTheme: "dark" as const,
      setPreference: () => {},
      cyclePreference: () => {},
      mounted,
    }),
    [mounted]
  );

  useLayoutEffect(() => {
    if (!mounted) return;
    applyThemeClass();
    window.dispatchEvent(
      new CustomEvent("kodo-theme-change", {
        detail: { preference: "dark", resolved: "dark" },
      })
    );
  }, [mounted]);

  /*
  useEffect(() => {
    if (preference !== "auto") return;
    const id = window.setInterval(() => setAutoTick((n) => n + 1), 60_000);
    return () => clearInterval(id);
  }, [preference]);
  */

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
