"use client";

import Link from "next/link";
import "./onepager.css";

export function OnePagerClient() {
  return (
    <div className="op-outer" data-module="pricing-one-pager">
      <div className="op-sheet">
        <header className="op-head">
          <p className="op-wordmark">FORHEMIT</p>
          <div className="op-actions print:hidden">
            <Link href="/pricing" className="op-back-link">
              ← Back to Pricing
            </Link>
            <button
              type="button"
              className="op-print-btn"
              onClick={() => window.print()}
            >
              Print / save as PDF
            </button>
          </div>
        </header>

        <main id="main" tabIndex={-1}>
          <h1 className="op-title">
            Selling your business to your employees — the two offers
          </h1>
          <p className="op-lede">
            Forhemit helps founders sell their business to their employees —
            100% employee ownership, at a price set by an independent valuation.
            There are two ways to work with us.
          </p>

          <div className="op-offers">
            <div className="op-offer">
              <h2>Self Guided Transition Service — $3,000 one-time</h2>
              <p>
                You run your own transition, with the complete toolkit: your
                personalized 120-Day Roadmap, vetted Preferred Partners
                introduced at each stage, financing help to lender standard, the
                checklist-first document vault, and closing coordination.
                Support by portal messaging within one business day, plus one
                kickoff call.
              </p>
              <p>
                <strong>Guarantee:</strong> full refund at any time before your
                roadmap is delivered, and for 14 days after — any reason, no
                argument. Full refund at any time if Forhemit declines you.
              </p>
              <p>
                <strong>Upgrade Credit:</strong> start a Custom Services engagement
                within 12 months and the full $3,000 is credited toward the
                Custom Services fee.
              </p>
            </div>
            <div className="op-offer">
              <h2>Managed — $75,000 / $100,000 / $125,000 by tier</h2>
              <p>
                A dedicated lead runs the Four-Month Path with you — the same
                roadmap, partners, financing, and closing, with Forhemit doing
                the running. Our fee: a fixed Managed engagement fee of $75,000,
                $100,000, or $125,000 by tier — agreed in writing before the
                work begins, paid at roadmap gates, and never a percentage of
                your sale. Professional partners are paid by you directly, at
                estimates you approve first — the full cost picture is on our
                Pricing page.
              </p>
              <p>
                <strong>Start:</strong> book a call. Your tier and fixed fee are
                agreed in writing before the work begins — the fee does not
                depend on the valuation.
              </p>
            </div>
          </div>

          <h2 className="op-h2">How buying works — payment only after approval</h2>
          <p className="op-body">
            It works like a loan application.{" "}
            <strong>1. Prequalification:</strong> the free 2-Minute Check — five
            yes-or-no questions, an instant answer.{" "}
            <strong>2. Company Fit:</strong> sixteen questions about the
            company&apos;s shape; you see a band and the reasons, never a bare
            score. <strong>3. Application:</strong> company details and document
            declarations under an NDA — then, and only then, you can pay. If
            your company doesn&apos;t qualify, you pay nothing. Your inquiry is
            confidential: nothing is shared with your employees, lenders, or
            anyone else.
          </p>

          <h2 className="op-h2">How we make money — and how we don&apos;t</h2>
          <p className="op-body">
            We make money two ways: the $3,000 Self Guided price, and the
            Managed engagement fee. That is all. We do not receive any money or
            anything else of value — monetary or non-monetary — from any of our
            professional partners. We do not pay referral fees or anything else
            of value for introductions, and we do not promise reciprocal
            referrals. Partner recommendations are never requirements: use your
            own professionals, or change any of ours at any time — your price,
            your roadmap, and our support stay exactly the same.
          </p>
        </main>

        <footer className="op-foot">
          <p>
            Forhemit was founded in 2026. We are new, and we say so. Forhemit is
            run by Stefano Stokes, Founder &amp; CEO.
          </p>
          <p>
            contact@forhemit.com · (510) 405-4330 · Full details:{" "}
            <Link href="/pricing">forhemit.com/pricing</Link>
          </p>
        </footer>
      </div>
    </div>
  );
}
