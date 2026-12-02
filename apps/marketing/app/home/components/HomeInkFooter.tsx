"use client";

import { useState, Suspense, lazy } from "react";
import Link from "next/link";
import SitemapModal from "../../components/modals/SitemapModal";

// Lazy load legal modal only (sitemap stays eager so the footer control
// works on first click) — same pattern as SiteFooter, whose modal
// triggers this footer mirrors for PR A parity (A11Y-08).
const LegalModal = lazy(() =>
  import("../../components/modals/LegalModal").then((mod) => ({
    default: mod.LegalModal,
  })),
);

/**
 * Ink homepage footer (prototype translation). The id="professionals"
 * anchor moved to the real For Professionals section in HomeInkSections
 * (D1 A, Phase 1); the nav and hero CTAs route there now.
 *
 * PR A (A11Y-08, WCAG 3.2.3): homepage footer parity with SiteFooter —
 * the same Sitemap and Legal modal triggers, Sitemap on the © row and
 * Legal on its own bottom row, so the homepage offers the same footer
 * navigation as every other route. No phone/email (D13 A stands).
 */
export function HomeInkFooter() {
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [showSitemapModal, setShowSitemapModal] = useState(false);

  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="ink-footer">
        <div className="ink-wrap">
          <div className="ink-footer-row">
            <Link className="ink-wordmark" href="/">
              FORHEMIT
            </Link>
            <nav className="ink-footer-nav" aria-label="Footer">
              <Link href="/#how">How it works</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/#professionals">For Professionals</Link>
              <Link href="/#about">About</Link>
            </nav>
          </div>
          {/* No phone/email in any footer (D13 A, extended to the ink footer
            at Stefano's direction 2026-11-30). The homepage closing section
            keeps its phone line — that is body copy, not footer. */}
          <div className="ink-footer-meta">
            <span>Employee-ownership transitions, done in the open.</span>
          </div>

          <div className="ink-footer-bottom">
            <span>© {currentYear} Forhemit PBC — All Rights Reserved</span>
            <button
              type="button"
              className="ink-footer-modal-link"
              onClick={() => setShowSitemapModal(true)}
            >
              Sitemap
            </button>
          </div>

          {/* Legal gets its own row at the bottom — same as SiteFooter. */}
          <div className="ink-footer-legal-row">
            <button
              type="button"
              className="ink-footer-modal-link"
              onClick={() => setShowLegalModal(true)}
            >
              Legal
            </button>
          </div>
        </div>
      </footer>

      {showLegalModal && (
        <Suspense fallback={null}>
          <LegalModal
            isOpen={showLegalModal}
            onClose={() => setShowLegalModal(false)}
          />
        </Suspense>
      )}
      <SitemapModal
        isOpen={showSitemapModal}
        onClose={() => setShowSitemapModal(false)}
      />
    </>
  );
}
