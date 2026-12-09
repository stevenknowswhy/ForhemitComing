"use client";

import Link from "next/link";

export function CTASection() {
  return (
    <section
      data-module="free-tools-cta"
      className="border-t border-line bg-ground py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8 lg:px-12">
        <h2 className="font-body text-subhead font-semibold leading-tight tracking-headline text-dsink sm:text-section">
          The tools show the picture
        </h2>
        <p className="mt-4 max-w-prose font-body text-copy leading-relaxed text-bodytext">
          When you want the picture applied to your business, the next step is
          a conversation — two minutes to an honest answer on whether an
          employee sale fits, and what it would take to close in ~120 days
          from Documents-Ready.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-token bg-actionbg px-7 py-3.5 font-body text-copy font-semibold text-onaction transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
          >
            Talk to us
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center rounded-token border border-linestrong bg-transparent px-7 py-3.5 font-body text-copy font-semibold text-dsink transition-colors hover:border-action hover:text-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
          >
            See pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
