"use client";

import { upcomingTools } from "../../_data/tools";

/**
 * Tools still being built in the free-tools sequence. These cards are
 * deliberately NOT links: nothing here points at a page that does not
 * exist yet, and no dates or availability are promised.
 */
export function UpcomingSection() {
  return (
    <section className="ft-section ft-section-upcoming">
      <div className="container">
        <h2 className="ft-group-title">Building in the open</h2>
        <p className="ft-group-intro">
          This hub grows one tool at a time, easiest first. These are next in
          the sequence — listed so you can see what is coming, and linked
          from here only when each one is live.
        </p>
        <div className="ft-grid">
          {upcomingTools.map((tool) => (
            <article key={tool.step} className="ft-card ft-card-upcoming">
              <p className="ft-step">Step {tool.step} in the sequence</p>
              <h3 className="ft-card-name">{tool.name}</h3>
              <p className="ft-card-promise">{tool.promise}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
