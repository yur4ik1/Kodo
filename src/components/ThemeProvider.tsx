"use client";

import { createContext, useContext, useLayoutEffect, useMemo, useState } from "react";

export type ThemePreference = "light";
export type ResolvedTheme = "light";

type ThemeContextValue = {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setPreference: (p: "light") => void;
  cyclePreference: () => void;
  mounted: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyThemeClass() {
  document.documentElement.classList.remove("dark");
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useLayoutEffect(() => {
    setMounted(true);
    applyThemeClass();
  }, []);

  const value = useMemo(
    () => ({
      preference: "light" as const,
      resolvedTheme: "light" as const,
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
        detail: { preference: "light", resolved: "light" },
      })
    );
  }, [mounted]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
