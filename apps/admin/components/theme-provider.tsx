"use client";

import { useCallback, useEffect, type ReactNode } from "react";
import {
  ThemeProvider as SharedThemeProvider,
  THEME_MODES,
  THEME_STORAGE_KEY,
  useTheme as useSharedTheme,
  type ThemeMode,
} from "@forhemit/shared/design-system/ThemeProvider";

export type { ThemeMode as Theme };
export { THEME_MODES, THEME_STORAGE_KEY };

/**
 * Keeps the legacy `.dark` class on <html> in sync with the shared
 * design-system `data-theme` attribute so Tailwind v3 `dark:` utilities
 * inside apps/admin stay aligned with the unified Light / Dark / Contrast
 * theme provider (D12).
 */
function AdminDarkClassSync({ children }: { children: ReactNode }) {
  const { mode } = useSharedTheme();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark");
  }, [mode]);

  return <>{children}</>;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <SharedThemeProvider>
      <AdminDarkClassSync>{children}</AdminDarkClassSync>
    </SharedThemeProvider>
  );
}

export function useTheme() {
  const { mode, setMode } = useSharedTheme();

  const toggle = useCallback(() => {
    const idx = THEME_MODES.indexOf(mode);
    const next = THEME_MODES[(idx + 1) % THEME_MODES.length];
    setMode(next);
  }, [mode, setMode]);

  return {
    theme: mode,
    mode,
    toggle,
    setTheme: setMode,
    setMode,
  };
}

/**
 * Blocking pre-paint init script for apps/admin <head> (D1, D4, D12):
 * reads the unified `forhemit-theme-mode` storage key, defaults to light
 * on first visit regardless of OS colour scheme, and applies both
 * `data-theme` and the Tailwind v3 `.dark` class before first paint.
 */
export const THEME_SCRIPT = `(function(){try{var m=localStorage.getItem("${THEME_STORAGE_KEY}");if(m!=="dark"&&m!=="contrast"){m="light";}var d=document.documentElement;d.setAttribute("data-theme",m);d.style.colorScheme=m==="dark"?"dark":"light";d.classList.toggle("dark",m==="dark");}catch(e){}})();`;
