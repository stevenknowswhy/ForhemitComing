"use client";

import { useTheme, type ThemeMode } from "./ThemeProvider";

const OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "contrast", label: "Contrast" },
];

/**
 * The mode switcher (D2–D3, D11): a small segmented pill in the header,
 * beside the other pills. Light / Dark are the ruled pair; Contrast is
 * the D11 accessibility preset, carried as the pill's third segment.
 * Colours come only from theme tokens — no literals (G2).
 */
export function ThemeModeToggle() {
  const { mode, setMode } = useTheme();
  return (
    <div
      role="group"
      aria-label="Colour mode"
      className="flex items-center gap-0 rounded-full border border-line bg-tabfill p-0.5"
    >
      {OPTIONS.map((opt) => {
        const active = mode === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => setMode(opt.value)}
            className={
              active
                ? "rounded-full bg-actionbg px-3 py-1 text-caption font-semibold text-onaction"
                : "rounded-full px-3 py-1 text-caption font-semibold text-bodytext hover:text-dsink"
            }
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
