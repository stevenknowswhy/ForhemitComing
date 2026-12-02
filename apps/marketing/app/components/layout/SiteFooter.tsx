"use client";

import { useState, Suspense, lazy } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AssessmentCta } from "../../home/components/AssessmentCta";
import SitemapModal from "../modals/SitemapModal";
import "./SiteFooter.css";

// Lazy load legal modal only (sitemap stays eager so the footer control
// works on first click) — same pattern as the GlobalFooter this replaces.
const LegalModal = lazy(() =>
  import("../modals/LegalModal").then((mod) => ({
    default: mod.LegalModal,
  })),
);

/**
 * Ink Phase 1 footer — the ruled mock (deep-audit rulings 2026-11-27 +
 * completeness rulings 2026-11-30): dark ink panel; brand block with the
 * ruled tagline verbatim (D11 A) and "San Francisco, CA" only (D14 B);
 * mock columns + Social (D10 A); Sitemap and Legal stay modal triggers
 * (D9 A), with Legal on its own row at the bottom (Stefano, 2026-11-30);
 * no phone or email anywhere in the footer (D13 A); the gold button opens
 * the one Check modal (D2 A).
 *
 * Exceptions are exactly D8 A — /coming-soon, /admin*, /pricing/one-pager —
 * plus "/" (the homepage, which keeps its own ink footer). The three ink
 * subpages (/benefits, /how-we-do-it-differently, /press) graduated to
 * this shared footer in Ink Phase 4 (2026-11-30).
 */
const FOOTER_FREE_ROUTES = new Set([
  "/",
  "/coming-soon",
  "/pricing/one-pager",
]);

const OWNER_LINKS = [
  { href: "/business-owners", label: "Business Owners" },
  { href: "/four-month-path", label: "How It Works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
];

const PROFESSION_LINKS = [
  { href: "/legal-practices", label: "Attorneys" },
  { href: "/brokers", label: "Brokers" },
  { href: "/accounting-firms", label: "CPAs" },
  { href: "/wealth-managers", label: "Wealth Managers" },
];

const RESOURCE_LINKS = [
  { href: "/education", label: "ESOP Education" },
  { href: "/blog", label: "Blog" },
  { href: "/the-exit-crisis", label: "The Exit Crisis" },
  { href: "/beyond-the-balance-sheet", label: "Beyond the Balance Sheet" },
  { href: "/benefits", label: "Why Employees Love Us" },
  { href: "/how-we-do-it-differently", label: "How We’re Different" },
];

const COMPANY_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/opt-in", label: "Communication Preferences" },
];

const SOCIAL_LINKS = [
  { href: "https://www.linkedin.com/company/forhemit", label: "LinkedIn ↗" },
];

function FooterColumn({
  heading,
  links,
}: {
  heading: string;
  links: { href: string; label: string }[];
}) {
  return (
    <nav className="site-footer-col" aria-label={heading}>
      <p className="site-footer-heading">{heading}</p>
      {links.map((item) => (
        <Link key={item.href} href={item.href} className="site-footer-link">
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function SiteFooter() {
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [showSitemapModal, setShowSitemapModal] = useState(false);
  const pathname = usePathname();

  if (!pathname) {
    return null;
  }
  if (FOOTER_FREE_ROUTES.has(pathname) || pathname.startsWith("/admin")) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="site-footer">
        <div className="site-footer-wrap">
          <div className="site-footer-main">
            <div className="site-footer-brand">
              <Link className="site-wordmark" href="/">
                FORHEMIT
              </Link>
              <p className="site-footer-tagline">
                100% employee-ownership succession — sell your business to
                your employees, at full price.
              </p>
              <p className="site-footer-loc">San Francisco, CA</p>
              <AssessmentCta className="site-gold site-footer-cta">
                Take the 2-Minute Check
              </AssessmentCta>
              <Link className="site-footer-contact" href="/contact">
                Contact us →
              </Link>
            </div>

            <FooterColumn heading="For Owners" links={OWNER_LINKS} />
            <FooterColumn heading="Professionals" links={PROFESSION_LINKS} />
            <FooterColumn heading="Resources" links={RESOURCE_LINKS} />
            <FooterColumn heading="Company" links={COMPANY_LINKS} />

            <nav className="site-footer-col" aria-label="Social">
              <p className="site-footer-heading">Social</p>
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="site-footer-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="site-footer-bottom">
            <span>© {currentYear} Forhemit PBC — All Rights Reserved</span>
            <button
              type="button"
              className="site-footer-modal-link"
              onClick={() => setShowSitemapModal(true)}
            >
              Sitemap
            </button>
          </div>

          {/* Legal gets its own row at the bottom (Stefano, 2026-11-30). */}
          <div className="site-footer-legal-row">
            <button
              type="button"
              className="site-footer-modal-link"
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
