"use client";

import { upcomingTools } from "../../_data/tools";

/**
 * Tools still being built in the free-tools sequence. These cards are
 * deliberately NOT links: nothing here points at a page that does not
 * exist yet, and no dates or availability are promised.
 */
export function UpcomingSection() {
  return (
    <section
      data-module="free-tools-upcoming"
      className="border-t border-line bg-band py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8 lg:px-12">
        <h2 className="font-body text-subhead font-semibold leading-tight tracking-headline text-dsink sm:text-section">
          Building in the open
        </h2>
        <p className="mt-4 max-w-prose font-body text-copy leading-relaxed text-bodytext">
          This hub grows one tool at a time, easiest first. These are next in
          the sequence — listed so you can see what is coming, and linked
          from here only when each one is live.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {upcomingTools.map((tool) => (
            <article
              key={tool.step}
              className="rounded-token border border-dashed border-line bg-ground/70 p-6"
            >
              <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-action">
                Step {tool.step} in the sequence
              </p>
              <h3 className="mt-3 font-body text-lede font-semibold leading-snug text-dsink">
                {tool.name}
              </h3>
              <p className="mt-3 font-body text-small leading-relaxed text-bodytext">
                {tool.promise}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
