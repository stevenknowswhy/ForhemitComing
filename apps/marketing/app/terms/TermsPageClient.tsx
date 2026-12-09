"use client";

import Link from "next/link";

export function TermsPageClient() {
  return (
    <main
      id="main"
      tabIndex={-1}
      data-module="legal-terms"
      className="bg-ground font-body text-dsink"
    >
      <section className="border-b border-line bg-ground py-14 sm:py-20">
        <div className="mx-auto w-full max-w-prose px-5 sm:px-8">
          <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-action">
            Legal
          </p>
          <h1 className="mt-4 font-body text-section font-semibold leading-tight tracking-headline text-dsink">
            Terms of Use
          </h1>
          <p className="mt-3 font-body text-caption text-dsmuted">
            Last updated: November 17, 2026
          </p>
        </div>
      </section>

      <section className="bg-ground py-12 sm:py-16">
        <div className="mx-auto w-full max-w-prose px-5 sm:px-8">
          <div className="space-y-10">
            <section>
              <h2 className="font-body text-subhead font-semibold leading-snug tracking-headline text-dsink">
                About this site
              </h2>
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                This website is published by Forhemit, an advisory firm that
                structures 100% employee-ownership (ESOP) transitions for
                founder-led businesses. The site describes our services; it does
                not offer or sell any product, security, or software.
              </p>
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                Forhemit is a California Public Benefit Corporation, based at 55
                9th Street, San Francisco, CA. Questions about these terms:{" "}
                <a
                  href="mailto:contact@forhemit.com"
                  className="text-action underline underline-offset-4 hover:opacity-80"
                >
                  contact@forhemit.com
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="font-body text-subhead font-semibold leading-snug tracking-headline text-dsink">
                Not professional advice
              </h2>
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                Content on this site — including explanations of Section 1042,
                valuation, financing, and timelines — is general educational
                information, not legal, tax, accounting, or investment advice for
                your specific situation. Consult your own qualified advisors before
                acting. An engagement with Forhemit begins only under a signed
                written agreement.
              </p>
            </section>

            <section>
              <h2 className="font-body text-subhead font-semibold leading-snug tracking-headline text-dsink">
                The free assessment
              </h2>
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                The assessment is a preliminary, no-cost evaluation of fit based on
                the information you provide. It is not a valuation, an offer, or a
                commitment to engage. Qualification standards referenced on this
                site (including revenue, headcount, and profitability) are
                guidelines applied in our judgment to each business individually.
              </p>
            </section>

            <section>
              <h2 className="font-body text-subhead font-semibold leading-snug tracking-headline text-dsink">
                Accuracy
              </h2>
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                We work to keep this site accurate, including statistics about the
                business-sale market, which reflect published industry estimates
                and may change over time. We make no warranty that any figure
                predicts an outcome for a particular business.
              </p>
            </section>

            <section>
              <h2 className="font-body text-subhead font-semibold leading-snug tracking-headline text-dsink">
                Intellectual property
              </h2>
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                &quot;Beyond the Balance Sheet™&quot; and the Forhemit name and site
                content are the property of Forhemit and may not be reproduced
                without permission, except for brief quotations with attribution.
              </p>
            </section>
          </div>

          <nav
            aria-label="Related legal pages"
            className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 font-body text-small text-dsmuted"
          >
            <Link
              href="/privacy"
              className="text-action underline underline-offset-4 hover:opacity-80"
            >
              Privacy Policy
            </Link>
            <Link
              href="/disclosures"
              className="text-action underline underline-offset-4 hover:opacity-80"
            >
              Disclosures
            </Link>
            <Link
              href="/opt-in"
              className="text-action underline underline-offset-4 hover:opacity-80"
            >
              Communication Preferences
            </Link>
          </nav>
        </div>
      </section>
    </main>
  );
}
