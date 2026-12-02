import type { ReactNode } from "react";

/**
 * Education segment layout — A11Y fix-forward (2026-12-02, §9 finding):
 * wraps every /education route in the page's single
 * <main id="main" tabIndex={-1}>, the target of the root layout's
 * skip link. None of the 8 education pages renders a <main> of its
 * own (verified at source, 2026-12-02), so this wrapper is the one
 * main landmark per education page — the same pattern PR A applied
 * across the rest of the site. tabIndex={-1} lets the skip link move
 * focus to it; the global #main:focus rule suppresses the ring there.
 */
export default function EducationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main id="main" tabIndex={-1}>
      {children}
    </main>
  );
}
