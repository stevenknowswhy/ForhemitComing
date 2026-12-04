"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

/**
 * The one theme component (D220). Every colour on the site flows from
 * tokens.json via the generated theme.css variables; this provider only
 * switches the `data-theme` attribute on <html>.
 *
 * Ruled behaviour (D1–D15):
 * - First visit is always LIGHT (D1) — no system-preference guessing.
 *   Reaffirmed explicitly by Stefano 2026-12-03 ("make light mode
 *   the default"): nothing in this provider or in the pre-paint init
 *   script below consults `prefers-color-scheme`; a first-ever visit
 *   renders light even on a dark-OS device. Only a visitor's own
 *   stored choice (D4) ever changes the starting mode.
 * - The visitor's choice is stored in localStorage and respected on
 *   every return visit (D4), so a stored choice survives new browser
 *   sessions; only a first-ever visit (nothing stored) starts light.
 * - Switching animates a soft ~300ms cross-fade of colours (D13) via the
 *   .theme-transition class defined in theme.css.
 * - A third 'contrast' preset exists for accessibility (D11).
 * - Print always renders light — handled by the @media print block in
 *   theme.css (D14), not here.
 */

export const THEME_MODES = ["light", "dark", "contrast"] as const;
export type ThemeMode = (typeof THEME_MODES)[number];

export const THEME_STORAGE_KEY = "forhemit-theme-mode";

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === "light" || value === "dark" || value === "contrast";
}

function colorSchemeFor(mode: ThemeMode): string {
  return mode === "dark" ? "dark" : "light";
}

function applyToDocument(mode: ThemeMode, animate: boolean) {
  const el = document.documentElement;
  if (animate) {
    el.classList.add("theme-transition");
    window.setTimeout(() => el.classList.remove("theme-transition"), 350);
  }
  el.setAttribute("data-theme", mode);
  el.style.colorScheme = colorSchemeFor(mode);
  // The blog's standalone stylesheet keys off html.blog-light / .blog-dark;
  // keep those classes in sync so blog pages follow the same mode.
  if (window.location.pathname.startsWith("/blog")) {
    el.classList.toggle("blog-dark", mode === "dark");
    el.classList.toggle("blog-light", mode !== "dark");
  }
}

/**
 * Blocking init script for the app <head>: applies the stored mode
 * (localStorage, D4) before first paint. The fallback when nothing
 * (or nothing valid) is stored is hard-coded "light" — the ruled
 * default (D1, reaffirmed 2026-12-03), deliberately NOT derived
 * from the OS colour scheme. Exported as a string so every app
 * (marketing, admin — D12) inlines the identical logic.
 */
export const themeInitScript = `(function(){try{var m=localStorage.getItem("${THEME_STORAGE_KEY}");if(m!=="dark"&&m!=="contrast"){m="light";}var d=document.documentElement;d.setAttribute("data-theme",m);d.style.colorScheme=m==="dark"?"dark":"light";if(window.location.pathname.indexOf("/blog")===0){d.classList.add(m==="dark"?"blog-dark":"blog-light");d.classList.remove(m==="dark"?"blog-light":"blog-dark");}}catch(e){}})();`;

interface ThemeContextValue {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>("light");
  const hydrated = useRef(false);

  // Hydrate from localStorage after mount (the init script has already
  // painted the right mode; this only syncs React state — no animation).
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      stored = null;
    }
    if (isThemeMode(stored) && stored !== "light") {
      setModeState(stored);
      applyToDocument(stored, false);
    }
    hydrated.current = true;
  }, []);

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode): the mode still applies
      // for this page view.
    }
    applyToDocument(next, hydrated.current);
  }, []);

  const value = useMemo(() => ({ mode, setMode }), [mode, setMode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
