"use client";

import { useTheme, type ThemeMode } from "./ThemeProvider";

/**
 * The mode switcher. Stefano's ruling 2026-12-03: a single compact
 * icon button that cycles the modes on click — Light → Dark →
 * Contrast → Light — replacing the D2–D3 segmented pill (Light /
 * Dark / Contrast text segments). Contrast (D11) remains a mode in
 * the cycle; only the control's form changed.
 *
 * The icon shows the CURRENT mode (sun / moon / half-filled circle),
 * drawn as inline SVG in currentColor so it follows the header's
 * theme tokens — no literals (G2), no icon library. The accessible
 * name and tooltip state the current mode and the one a click
 * switches to, so the control is fully described without sight of
 * the icon. Focus uses the site's global :focus-visible ring.
 */

const NEXT_MODE: Record<ThemeMode, ThemeMode> = {
  light: "dark",
  dark: "contrast",
  contrast: "light",
};

const MODE_LABEL: Record<ThemeMode, string> = {
  light: "Light",
  dark: "Dark",
  contrast: "Contrast",
};

function ModeIcon({ mode }: { mode: ThemeMode }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
  };
  if (mode === "light") {
    // Sun: centre circle plus rays.
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </svg>
    );
  }
  if (mode === "dark") {
    // Moon: crescent.
    return (
      <svg {...common}>
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    );
  }
  // Contrast: a circle whose right half is filled.
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ThemeModeToggle() {
  const { mode, setMode } = useTheme();
  const next = NEXT_MODE[mode];
  const description = `Colour mode: ${MODE_LABEL[mode]} — switch to ${MODE_LABEL[next]}`;
  return (
    <button
      type="button"
      onClick={() => setMode(next)}
      aria-label={description}
      title={description}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-tabfill text-dsink transition-colors hover:text-action"
    >
      <ModeIcon mode={mode} />
      {/* Announce the mode change to assistive tech without moving focus. */}
      <span aria-live="polite" className="sr-only">
        {MODE_LABEL[mode]} mode
      </span>
    </button>
  );
}
