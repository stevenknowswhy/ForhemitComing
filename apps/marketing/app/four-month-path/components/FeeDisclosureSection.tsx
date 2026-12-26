"use client";

import { useState, Suspense, lazy } from "react";

const FeeTransparencyModal = lazy(() =>
  import("./FeeTransparencyModal").then((m) => ({ default: m.FeeTransparencyModal }))
);

export function FeeDisclosureSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="fmp-fees" className="fmp-section fmp-fee-disclosure" aria-labelledby="fmp-fee-disclosure-heading">
      <h2 id="fmp-fee-disclosure-heading" className="fmp-section-title">
        Fees
      </h2>
      <div className="fmp-fee-disclosure-inner">
        <div className="fmp-fee-disclosure-text">
          <p className="fmp-fee-disclosure-eyebrow">Full transparency</p>
          <p className="fmp-fee-disclosure-title">
            Every sale has fees. Here&apos;s exactly what to expect.
          </p>
          <p className="fmp-fee-disclosure-body">
            Our fee: a fixed Managed engagement fee of $75,000, $100,000, or $125,000 by tier — agreed in writing before the work begins, paid at roadmap gates, and never a percentage of your sale. Professional partners are paid by you directly, at estimates you approve first. Here is what our fee covers.
          </p>
          <p className="fmp-fee-disclosure-body">
            Prefer to run it yourself? The Self Guided Transition Service is $3,000 one-time &mdash; the complete toolkit for your transition, credited in full toward Custom or Managed if you move up within 12 months.
          </p>
        </div>
        <span className="fmp-cta-shell fmp-cta-shell--inline">
          <span className="fmp-cta-shell__glow" aria-hidden />
          <button type="button" className="fmp-fee-disclosure-btn" onClick={() => setIsOpen(true)}>
            See What Our Fee Covers
          </button>
        </span>
      </div>

      <Suspense fallback={null}>
        {isOpen && (
          <FeeTransparencyModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
        )}
      </Suspense>
    </section>
  );
}
