"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wordmark } from "./Wordmark";
import { openConsentBanner } from "@/lib/analytics/consent";

/**
 * The one footer (D225, gate G4), implementing the ruled pattern
 * (D71–D82): a hairline rule above the wordmark row; four columns —
 * Visit / Quick Links / Portals / Connect; Legal as its own row at the
 * very bottom, © left and Terms · Notes & Disclosures · Privacy ·
 * Sitemap right, with the quiet back-to-top link (D82). Hidden in
 * print (D80).
 *
 * FULLY LIGHT (Stefano's ruling, 2026-12-03 — overrides the light-mode
 * deep-green gradient): the footer ground is the paper token (soft
 * off-white) with ink text and deep-green accents only. It still
 * follows the page mode (D79): the same token classes flip in the
 * dark theme, where paper is the dark ground and ink is pale. No newsletter field: D81 adds one only
 * when a newsletter exists. App surfaces keep their own chrome
 * (D69, D216).
 */
const CHROME_FREE_ROUTES = new Set([
  "/coming-soon",
  "/pricing/one-pager",
  "/maintenance",
]);

const CHROME_FREE_PREFIXES = [
  "/admin",
  "/portal",
  "/login",
  "/auth",
  "/pay",
  "/payment",
];

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
  { href: "/education", label: "Education" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const PORTALS = [
  { href: "/login", label: "Client Login" },
  // Employee / Student / Vendor portals do not exist yet as distinct
  // destinations: all four logins use the single sign-in door (/login)
  // until they do.
  { href: "/login", label: "Employee Login" },
  { href: "/login", label: "Student Login" },
  { href: "/login", label: "Vendor Login" },
];

function FooterColumn({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <nav aria-label={heading}>
      <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-action">
        {heading}
      </p>
      <div className="mt-5 flex flex-col items-start gap-3">{children}</div>
    </nav>
  );
}

const LINK_CLASS =
  "font-body text-copy text-bodytext transition-colors hover:text-dsink";

export function SiteFooter() {
  const pathname = usePathname();

  if (!pathname) {
    return null;
  }
  if (
    CHROME_FREE_ROUTES.has(pathname) ||
    CHROME_FREE_PREFIXES.some((p) => pathname.startsWith(p))
  ) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  return (
    <footer
      data-chrome="site-footer"
      className="bg-paper text-dsink print:hidden"
    >
      <div className="mx-auto w-full max-w-page px-5 pb-10 pt-16 sm:px-8 lg:px-12">
        <div className="border-t border-line pt-10">
          <Link href="/" aria-label="Forhemit — home" className="text-dsink">
            <Wordmark />
          </Link>
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <FooterColumn heading="Visit">
            <p className="font-body text-copy font-semibold text-dsink">
              Forhemit PBC
            </p>
            <p className={LINK_CLASS}>San Francisco, California</p>
            <p className={LINK_CLASS}>A public benefit corporation</p>
          </FooterColumn>

          <FooterColumn heading="Quick Links">
            {QUICK_LINKS.map((l) => (
              <Link key={l.label} href={l.href} className={LINK_CLASS}>
                {l.label}
              </Link>
            ))}
          </FooterColumn>

          <FooterColumn heading="Portals">
            {PORTALS.map((l) => (
              <Link key={l.label} href={l.href} className={LINK_CLASS}>
                {l.label}
              </Link>
            ))}
          </FooterColumn>

          <FooterColumn heading="Connect">
            <a href="tel:+15104054330" className={LINK_CLASS}>
              (510) 405-4330
            </a>
            <Link href="/contact" className={`${LINK_CLASS} font-semibold`}>
              Contact Us
            </Link>
            <a
              href="https://www.linkedin.com/company/forhemit"
              target="_blank"
              rel="noreferrer"
              className={`${LINK_CLASS} font-semibold`}
            >
              LinkedIn
            </a>
          </FooterColumn>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6">
          <span className="font-body text-small text-bodytext">
            © {currentYear} Forhemit PBC. All rights reserved.
          </span>
          <span className="ml-auto flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/terms" className={LINK_CLASS}>
              Terms of Use
            </Link>
            <Link href="/disclosures" className={LINK_CLASS}>
              Notes &amp; Disclosures
            </Link>
            <Link href="/privacy" className={LINK_CLASS}>
              Privacy
            </Link>
            <button
              type="button"
              onClick={() => openConsentBanner()}
              className={`${LINK_CLASS} cursor-pointer`}
            >
              Cookie Settings
            </button>
            <Link href="/sitemap" className={LINK_CLASS}>
              Sitemap
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={`${LINK_CLASS} cursor-pointer`}
            >
              Back to top
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
