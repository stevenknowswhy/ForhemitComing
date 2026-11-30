"use client";

import { trackBeginIntakeClick, trackTwoMinuteCheckClick } from "@/lib/analytics/highIntent";
import { AssessmentCta } from "../../home/components/AssessmentCta";

interface FinalCtaSectionProps {
  onBeginIntake: () => void;
}

export function FinalCtaSection({ onBeginIntake }: FinalCtaSectionProps) {
  return (
    <section id="fmp-get-started" className="fmp-section fmp-final-cta" aria-labelledby="fmp-final-cta-heading">
      <h2 id="fmp-final-cta-heading" className="fmp-final-cta-headline">
        120 days from Documents-Ready, this could be finished.
      </h2>
      <div className="fmp-final-cta-actions fmp-final-cta-actions--row">
        <span
          className="fmp-cta-shell"
          onClick={() => trackTwoMinuteCheckClick("four_month_path_footer")}
        >
          <span className="fmp-cta-shell__glow" aria-hidden />
          <AssessmentCta className="site-gold fmp-btn fmp-btn-primary">
            See If You Qualify →
          </AssessmentCta>
        </span>
        <span className="fmp-cta-shell">
          <span className="fmp-cta-shell__glow" aria-hidden />
          <button
            type="button"
            className="fmp-btn fmp-btn-secondary"
            onClick={() => {
              trackBeginIntakeClick("four_month_path_footer", "nda");
              onBeginIntake();
            }}
          >
            Begin Confidential Intake
          </button>
        </span>
      </div>
    </section>
  );
}
