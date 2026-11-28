"use client";

import Link from "next/link";

export function CTASection() {
  return (
    <section className="ft-section ft-cta">
      <div className="container">
        <h2 className="ft-group-title">The tools show the picture</h2>
        <p className="ft-group-intro">
          When you want the picture applied to your business, the next step is
          a conversation — two minutes to an honest answer on whether an
          employee sale fits, and what it would take to close in ~120 days
          from Documents-Ready.
        </p>
        <div className="ft-cta-actions">
          <Link href="/contact" className="ft-cta-button">
            Talk to us
          </Link>
          <Link href="/pricing" className="ft-cta-button ft-cta-button-alt">
            See pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
