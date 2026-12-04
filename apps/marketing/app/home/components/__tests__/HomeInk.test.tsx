import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import BenefitsPage from "../../../benefits/page";
import HowWeDoItDifferentlyPage from "../../../how-we-do-it-differently/page";

/**
 * Retired with the v3 rebuild (2026-12-02): the tests for the DeepBook-ink
 * homepage itself (HomeInkHeader/Hero/Sections/Footer). The homepage is
 * now shared modules (packages/shared/src/modules) rendered from
 * app/home/content.ts under the one SiteHeader/SiteFooter chrome.
 * What remains here covers the ink components the not-yet-rebuilt pages
 * still use — HomeInkClosing/HomeInkEffects and home-ink.css on
 * /benefits and /how-we-do-it-differently.
 */

// The modal provider pulls next/navigation + modal CSS chains; the ink
// components only need its CTA openers, so stub the hook.
vi.mock("../HomeModalProvider", () => ({
  useHomeModals: () => ({
    openTwoMinuteCheck: vi.fn(),
    openIntake: vi.fn(),
  }),
  HomeModalProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

// import.meta.url is not a file URL under this vitest setup; resolve the
// stylesheet from whichever cwd the suite runs in (app dir or repo root).
const cssPath = [
  join(process.cwd(), "app/home/styles/home-ink.css"),
  join(process.cwd(), "apps/marketing/app/home/styles/home-ink.css"),
].find((p) => existsSync(p));
if (!cssPath) throw new Error("home-ink.css not found from cwd " + process.cwd());
const css = readFileSync(cssPath, "utf-8");

describe("Fix pass 2026-11-27 (F1/F4)", () => {
  // The subpages mount HomeInkEffects, which reads matchMedia — jsdom has
  // none, so stub the non-reduced-motion case for this block.
  beforeEach(() => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );
  });

  it("F1: ink headings declare their own family and per-surface colors", () => {
    // Base rule beats the global dark-serif element rule (0-1-1 > 0-0-1).
    expect(css).toMatch(/\.home-ink h1,\s*\.home-ink h2,\s*\.home-ink h3,\s*\.home-ink h4\s*{[^}]*font-family:[^}]*color: var\(--ink-text\)/);
    expect(css).toContain(".home-ink .ink-hero h1 { color: var(--ink-paper); }");
    expect(css).toMatch(/\.home-ink \.ink-dark h1,\s*\.home-ink \.ink-dark h2,\s*\.home-ink \.ink-dark h3\s*{\s*color: var\(--ink-paper\);/);
    expect(css).toContain(".home-ink .ink-compare-card.ink-featured h3 { color: var(--ink-paper); }");
    // Hero carries the poster frame as a CSS background fallback (F2),
    // shipped as a data URI (the push route cannot commit binaries).
    expect(css).toContain('url("data:image/jpeg;base64,');
  });

  it("F3: reveal fades are ≤500ms", () => {
    const durations = Array.from(css.matchAll(/\.ink-reveal[^{]*{[^}]*transition: opacity (0\.\d+)s/g)).map(
      (m) => parseFloat(m[1]),
    );
    expect(durations.length).toBeGreaterThan(0);
    durations.forEach((d) => expect(d).toBeLessThanOrEqual(0.5));
  });

  it("F4: /benefits renders its headline and the closing pattern", () => {
    const { container } = render(<BenefitsPage />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("See why employees love us");
    expect(container.textContent).toContain("An ownership stake in the company you work for");
    expect(container.textContent).toContain("Retirement wealth, built at work");
    expect(container.textContent).toContain("This is free.");
    expect(container.textContent?.toLowerCase()).not.toContain("tax-free");
  });

  it("F4: /how-we-do-it-differently renders its headline, fees, and deferral language", () => {
    const { container } = render(<HowWeDoItDifferentlyPage />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "No gatekeepers. Everything in the open.",
    );
    expect(container.textContent).toContain("$3,000");
    expect(container.textContent).toContain("120-day clock");
    expect(container.textContent).toContain("tax-deferred");
    expect(container.textContent?.toLowerCase()).not.toContain("tax-free");
  });
});

describe("Closing centering fix 2026-11-27", () => {
  it("closing: every piece declares its own centering (globals caps <p> at 45rem)", () => {
    // The CTA row spans the full width and centers its combined group.
    expect(css).toMatch(
      /\.ink-closing-cta-row {[^}]*width: 100%;[^}]*justify-content: center;[^}]*text-align: center;/,
    );
    // "This is free." drops the global p max-width cap.
    expect(css).toMatch(/\.ink-closing-free {[^}]*max-width: none;/);
    // The phone line's capped box is itself centered, text centered.
    expect(css).toMatch(/\.ink-phone {[^}]*margin-inline: auto;[^}]*text-align: center;/);
    // The headline declares its centering rather than relying on inheritance.
    expect(css).toMatch(/\.ink-closing h2 {[^}]*margin: 0 auto;[^}]*text-align: center;/);
  });

  it("closing: at phone widths the CTA row stacks as a centered column", () => {
    expect(css).toMatch(
      /@media \(max-width: 560px\) {[\s\S]*?\.ink-closing-cta-row { flex-direction: column; align-items: center; }/,
    );
  });
});
