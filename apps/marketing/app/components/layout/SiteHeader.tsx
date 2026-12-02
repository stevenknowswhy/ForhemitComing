"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AssessmentCta } from "../../home/components/AssessmentCta";
import "./SiteHeader.css";

/**
 * Ink Phase 1 header (D12 A): announcement banner + floating pill nav on
 * marketing pages; pill nav only on legal/utility pages; /contact gets the
 * pill without a Check button (it would duplicate the page's own purpose).
 * The gold pill opens the one 2-Minute Check modal via the root-layout
 * provider (D2 A / D3 A) — the AssessmentCta island, same as the homepage.
 *
 * Chrome-free routes keep their own patterns: "/" (the ink homepage),
 * /coming-soon, /admin*, /pricing/one-pager (printable). The three ink
 * subpages (/benefits, /how-we-do-it-differently, /press) graduated to
 * this shared chrome in Ink Phase 4 (2026-11-30) and are banner routes.
 */
const CHROME_FREE_ROUTES = new Set([
  "/",
  "/coming-soon",
  "/pricing/one-pager",
]);

const BANNER_ROUTES = new Set([
  "/business-owners",
  "/four-month-path",
  "/pricing",
  "/about",
  "/faq",
  "/benefits",
  "/how-we-do-it-differently",
  "/press",
  "/legal-practices",
  "/brokers",
  "/accounting-firms",
  "/wealth-managers",
  "/the-exit-crisis",
  "/beyond-the-balance-sheet",
  "/free-tools",
]);

export function SiteHeader() {
  const pathname = usePathname();

  if (!pathname) {
    return null;
  }
  if (CHROME_FREE_ROUTES.has(pathname) || pathname.startsWith("/admin")) {
    return null;
  }

  const showBanner =
    BANNER_ROUTES.has(pathname) || pathname.startsWith("/blog");
  const showCheck = pathname !== "/contact";

  return (
    <header>
      {showBanner && (
        <div className="site-announce">
          <Link href="/benefits">See why employees love us! →</Link>
        </div>
      )}

      <div className="site-nav-shell">
        <nav className="site-nav" aria-label="Main">
          <Link className="site-wordmark" href="/">
            FORHEMIT
          </Link>
          <div className="site-nav-links">
            <Link href="/#how">How it works</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/education">Education</Link>
            <Link href="/#professionals">For Professionals</Link>
            <Link href="/#about">About</Link>
          </div>
          {showCheck && (
            <AssessmentCta className="site-nav-cta site-gold">
              Take the 2-Minute Check
            </AssessmentCta>
          )}
        </nav>
      </div>
    </header>
  );
}
