"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";

/** User choice: follow local time, or lock light / dark */
export type ThemePreference = "auto" | "light" | "dark";

export type ResolvedTheme = "light" | "dark";

type ThemeContextValue = {
  /** Stored user choice */
  preference: ThemePreference;
  /** What the UI actually uses after resolving `auto` */
  resolvedTheme: ResolvedTheme;
  setPreference: (p: ThemePreference) => void;
  /** Cycles: auto → light → dark → auto */
  cyclePreference: () => void;
  mounted: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const PREF_KEY = "kodo-theme-pref";
const LEGACY_KEY = "kodo-theme";

const PREF_CYCLE: ThemePreference[] = ["auto", "light", "dark"];

/** 07:00–19:59 → light; night → dark (visitor’s local clock). */
export function resolveHourTheme(date = new Date()): ResolvedTheme {
  const h = date.getHours();
  return h >= 7 && h < 20 ? "light" : "dark";
}

function readPreference(): ThemePreference {
  if (typeof window === "undefined") return "auto";
  try {
    let pref = localStorage.getItem(PREF_KEY) as ThemePreference | null;
    if (!pref || (pref !== "auto" && pref !== "light" && pref !== "dark")) {
      const leg = localStorage.getItem(LEGACY_KEY);
      if (leg === "dark" || leg === "light") {
        pref = leg;
        localStorage.setItem(PREF_KEY, pref);
      } else {
        pref = "auto";
      }
    }
    return pref;
  } catch {
    return "auto";
  }
}

function resolvePreference(pref: ThemePreference, date = new Date()): ResolvedTheme {
  if (pref === "light" || pref === "dark") return pref;
  return resolveHourTheme(date);
}

function applyThemeClass(theme: ResolvedTheme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>("auto");
  const [mounted, setMounted] = useState(false);
  const [autoTick, setAutoTick] = useState(0);

  useLayoutEffect(() => {
    setPreferenceState(readPreference());
    setMounted(true);
  }, []);

  const resolvedTheme = useMemo((): ResolvedTheme => {
    if (!mounted) return "light";
    return resolvePreference(preference, new Date());
  }, [mounted, preference, autoTick]);

  useLayoutEffect(() => {
    if (!mounted) return;
    applyThemeClass(resolvedTheme);
    window.dispatchEvent(
      new CustomEvent("kodo-theme-change", {
        detail: { preference, resolved: resolvedTheme },
      })
    );
  }, [mounted, resolvedTheme, preference]);

  useEffect(() => {
    if (preference !== "auto") return;
    const id = window.setInterval(() => setAutoTick((n) => n + 1), 60_000);
    return () => clearInterval(id);
  }, [preference]);

  useEffect(() => {
    if (preference !== "auto") return;
    const onVis = () => {
      if (document.visibilityState === "visible") setAutoTick((n) => n + 1);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [preference]);

  const setPreference = useCallback((p: ThemePreference) => {
    setPreferenceState(p);
    try {
      localStorage.setItem(PREF_KEY, p);
    } catch {
      /* ignore */
    }
  }, []);

  const cyclePreference = useCallback(() => {
    setPreferenceState((prev) => {
      const i = PREF_CYCLE.indexOf(prev);
      const next = PREF_CYCLE[(i + 1) % PREF_CYCLE.length];
      try {
        localStorage.setItem(PREF_KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      preference,
      resolvedTheme,
      setPreference,
      cyclePreference,
      mounted,
    }),
    [preference, resolvedTheme, setPreference, cyclePreference, mounted]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
