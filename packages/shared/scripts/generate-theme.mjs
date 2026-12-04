// Generates theme.css from tokens.json (D221: tokens.json is the source;
// CSS variables and the Tailwind v4 theme are generated from it).
// Run: pnpm --filter @forhemit/shared generate:theme
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const dir = join(here, "..", "src", "design-system");
const tokens = JSON.parse(readFileSync(join(dir, "tokens.json"), "utf8"));

// Tailwind v4 colour utility name -> CSS variable (runtime, per-theme).
const COLOR_MAP = {
  ground: "--ds-ground",
  band: "--ds-band",
  surface: "--ds-surface",
  dsink: "--ds-ink",
  bodytext: "--ds-body",
  dsfaint: "--ds-faint",
  dsmuted: "--ds-muted",
  action: "--ds-action",
  actionbg: "--ds-action-bg",
  onaction: "--ds-on-action",
  deep: "--ds-action-deep",
  line: "--ds-line",
  linelight: "--ds-line-light",
  linestrong: "--ds-line-strong",
  tabfill: "--ds-tab-fill",
  error: "--ds-error",
  gold: "--ds-gold",
  paper: "--ds-paper",
  white: "--ds-white",
  headertint: "--ds-header-tint",
  ondeep: "--ds-on-deep",
  ondeepmuted: "--ds-on-deep-muted",
};

function themeBlock(selector, theme) {
  const lines = Object.keys(theme.colors)
    .sort()
    .map((k) => `  --ds-${k}: ${theme.colors[k]};`);
  return `${selector} {\n  color-scheme: ${theme.colorScheme};\n${lines.join("\n")}\n}`;
}

const light = tokens.themes.light;
const out = [];
out.push(`/* GENERATED from tokens.json v${tokens.version} — do not edit by hand.`);
out.push(`   Regenerate: pnpm --filter @forhemit/shared generate:theme */`);
out.push("");
out.push(themeBlock(':root, [data-theme="light"]', light));
out.push("");
out.push(themeBlock('[data-theme="dark"]', tokens.themes.dark));
out.push("");
out.push(themeBlock('[data-theme="contrast"]', tokens.themes.contrast));
out.push("");
// D14: print always renders the light palette, whatever the screen shows.
out.push("@media print {");
out.push(
  themeBlock("  :root", light)
    .split("\n")
    .map((l) => `  ${l}`)
    .join("\n")
);
out.push("}");
out.push("");
// D27: text selection is the pale band tint (per-theme token).
out.push("::selection {");
out.push("  background: var(--ds-selection);");
out.push("  color: var(--ds-selection-ink);");
out.push("}");
out.push("");
// D11: the contrast preset gets a heavier, haloed focus ring — the
// action outline carries on light surfaces, the ground halo + outer
// action ring carry on deep ones — so keyboard focus stays unmistakable
// in the high-contrast theme. Token-driven; no literals.
out.push('[data-theme="contrast"] :focus-visible {');
out.push("  outline: 3px solid var(--ds-action);");
out.push("  outline-offset: 2px;");
out.push(
  "  box-shadow: 0 0 0 5px var(--ds-ground), 0 0 0 8px var(--ds-action);"
);
out.push("}");
out.push("");
// D13: a soft ~300ms cross-fade of colours while the mode switches. The
// ThemeProvider adds .theme-transition to <html> only during a switch.
out.push(".theme-transition,");
out.push(".theme-transition *,");
out.push(".theme-transition *::before,");
out.push(".theme-transition *::after {");
out.push(
  "  transition: background-color 300ms ease, border-color 300ms ease, color 300ms ease, fill 300ms ease, stroke 300ms ease !important;"
);
out.push("}");
out.push("");
// Tailwind v4 theme: runtime colour mapping (inline) + static scales.
out.push("@theme inline {");
for (const [name, varName] of Object.entries(COLOR_MAP)) {
  out.push(`  --color-${name}: var(${varName});`);
}
out.push("}");
out.push("");
out.push("@theme {");
out.push(`  --font-body: ${tokens.fonts.sans};`);
for (const [name, px] of Object.entries(tokens.textSizes)) {
  out.push(`  --text-${name}: ${px}px;`);
}
for (const [name, value] of Object.entries(tokens.spacing)) {
  out.push(`  --spacing-${name}: ${typeof value === "number" ? `${value}px` : value};`);
}
out.push(`  --container-page: ${tokens.widthsPx.page}px;`);
out.push(`  --container-prose: ${tokens.widthsPx.prose}px;`);
out.push(`  --container-panel: ${tokens.widthsPx.panel}px;`);
out.push(`  --container-names: ${tokens.widthsPx.names}px;`);
out.push(`  --container-mid: ${tokens.widthsPx.mid}px;`);
out.push(`  --container-text: ${tokens.widthsPx.text}px;`);
// Breakpoint order is load-bearing: Tailwind v4 emits responsive
// variants in the order the --breakpoint-* keys are declared, and a
// lone custom breakpoint landed BEFORE sm/md in the compiled cascade,
// so makena: could never override sm: on the same property (Group A
// second-pass finding; root fix in Group B). Emit the full scale in
// ascending order around the ruled makena breakpoint.
out.push(`  --breakpoint-sm: ${tokens.breakpointsPx.sm}px;`);
out.push(`  --breakpoint-md: 768px;`);
out.push(`  --breakpoint-makena: ${tokens.breakpointsPx.md}px;`);
out.push(`  --breakpoint-lg: 1024px;`);
out.push(`  --breakpoint-xl: 1280px;`);
out.push(`  --breakpoint-2xl: 1536px;`);
out.push(`  --radius-token: ${tokens.radius};`);
for (const [name, value] of Object.entries(tokens.tracking)) {
  out.push(`  --tracking-${name}: ${value};`);
}
out.push("}");
out.push("");
out.push(":root {");
for (const [name, value] of Object.entries(tokens.motion)) {
  const kebab = name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
  out.push(`  --${kebab}: ${value};`);
}
out.push("}");

writeFileSync(join(dir, "theme.css"), out.join("\n") + "\n");
console.log(`theme.css generated from tokens.json v${tokens.version}`);
