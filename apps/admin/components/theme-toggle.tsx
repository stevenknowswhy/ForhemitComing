"use client";

import { Contrast, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

const NEXT_LABEL = {
  light: "Theme: Light. Switch to Dark mode",
  dark: "Theme: Dark. Switch to High Contrast mode",
  contrast: "Theme: High Contrast. Switch to Light mode",
} as const;

export function ThemeToggle() {
  const { mode, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex h-9 w-9 items-center justify-center rounded-md text-[#5A5A5A] transition-colors hover:bg-[var(--bg-hover)] hover:text-[#1A1A1A] dark:text-[#A8A5A0] dark:hover:text-[#E8E6E1]"
      aria-label={NEXT_LABEL[mode]}
      title={NEXT_LABEL[mode]}
    >
      {mode === "light" && <Sun size={18} strokeWidth={2} aria-hidden="true" />}
      {mode === "dark" && <Moon size={18} strokeWidth={2} aria-hidden="true" />}
      {mode === "contrast" && (
        <Contrast size={18} strokeWidth={2} aria-hidden="true" />
      )}
    </button>
  );
}
