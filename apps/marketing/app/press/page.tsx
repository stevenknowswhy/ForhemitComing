import type { Metadata } from "next";
import { HomeModalProvider } from "../home/components/HomeModalProvider";
import {
  HomeInkEffects,
  HomeInkFooter,
  HomeInkHeader,
} from "../home";
import "../home/styles/home-ink.css";

export const metadata: Metadata = {
  alternates: { canonical: "/press" },
  title: "Press & Media | Forhemit",
  description:
    "For journalists, podcast hosts and event organizers: Forhemit's boilerplate, spokesperson bio, topics and media contact.",
};

/**
 * /press — Press & Media page (2026-11-29). Built ONLY from approved
 * assets: the short company boilerplate, Stefano's person bio and the
 * podcast one-sheet in PR-GTM-PROFILE-COPY-PACK-2026-11-29.md (wording
 * approved by Stefano 2026-11-29), plus ruled key facts (founded 2026;
 * fixed Managed fee $75K/$100K/$125K by EBITDA tier per PR #96's
 * conformed model; $3,000 Self Guided credited toward Managed; 120 days
 * from Documents-Ready). Section 1042 is always stated as a deferral.
 * No street address; no partner names (bench is by role only, D7 B).
 * Chrome: the ink header/footer (global chrome hides on this path).
 */
export default function PressPage() {
  return (
    <HomeModalProvider>
      <div className="home-ink">
        <HomeInkHeader />

        <section className="ink-page-hero">
          <div className="ink-wrap">
            <p className="ink-kicker ink-reveal">Press &amp; Media</p>
            <h1 className="ink-reveal">Press &amp; Media</h1>
            <p className="ink-section-lede ink-reveal">
              For journalists, podcast hosts and event organizers.
            </p>
          </div>
        </section>

        <section className="ink-light ink-section-pad">
          <div className="ink-wrap">
            <p className="ink-kicker ink-reveal">About Forhemit</p>
            <h2 className="ink-reveal">About Forhemit</h2>
            <p className="ink-section-lede ink-reveal">
              Forhemit is a San Francisco firm that helps owners of profitable companies sell
              their business to their employees through a 100% ESOP — a fixed-fee, fully
              published price, and a 120-day path from documents-ready to close. Founded in
              2026. We are new, and we say so. (510) 405-4330 · Stefano.stokes@forhemit.com ·
              forhemit.com
            </p>
          </div>
        </section>

        <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
          <div className="ink-wrap">
            <p className="ink-kicker ink-reveal">Spokesperson</p>
            <h2 className="ink-reveal">Stefano Stokes, Founder &amp; CEO</h2>
            <p className="ink-section-lede ink-reveal">
              Stefano Stokes is the Founder &amp; CEO of Forhemit, a San Francisco firm that
              helps business owners sell to their employees through 100% ESOP transitions. His
              work focuses on the exit bottleneck facing profitable small companies — most
              never sell at all — and on making the employee-ownership exit fixed-fee,
              transparent and fast: 120 days from documents-ready. Forhemit was founded in
              2026.
            </p>
          </div>
        </section>

        <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
          <div className="ink-wrap">
            <p className="ink-kicker ink-reveal">Topics</p>
            <h2 className="ink-reveal">What he can speak to</h2>
            <p className="ink-section-lede ink-reveal">
              The exit crisis nobody talks about: most profitable small businesses never sell —
              they close. What a 100% employee buyout (ESOP) does instead, what it actually
              costs, and why the fee is fixed and published.
            </p>
            <div className="ink-compare-grid">
              <article className="ink-compare-card ink-reveal">
                <h3>The exit crisis</h3>
                <ul>
                  <li>
                    Why ~9 in 10 small-business exits end in closure rather than a sale.
                  </li>
                </ul>
              </article>
              <article className="ink-compare-card ink-reveal">
                <h3>How a 100% ESOP works</h3>
                <ul>
                  <li>How a 100% ESOP works in plain terms.</li>
                </ul>
              </article>
              <article className="ink-compare-card ink-reveal">
                <h3>Section 1042</h3>
                <ul>
                  <li>The §1042 tax deferral for eligible C-corp owners.</li>
                </ul>
              </article>
              <article className="ink-compare-card ink-reveal">
                <h3>The S-corp shield</h3>
                <ul>
                  <li>The S-corp ESOP tax shield.</li>
                </ul>
              </article>
              <article className="ink-compare-card ink-reveal">
                <h3>Documents-Ready</h3>
                <ul>
                  <li>
                    What &quot;documents-ready&quot; means and why the clock runs 120 days from
                    there.
                  </li>
                </ul>
              </article>
              <article className="ink-compare-card ink-reveal">
                <h3>Before any exit conversation</h3>
                <ul>
                  <li>What owners should line up before any exit conversation.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="ink-dark ink-section-pad">
          <div className="ink-wrap">
            <p className="ink-kicker ink-reveal">Key facts</p>
            <h2 className="ink-reveal">Key facts</h2>
            <p className="ink-section-lede ink-reveal">
              Forhemit was founded in 2026. We are new, and we say so.
            </p>
            <div className="ink-counters-grid">
              <div className="ink-counter ink-reveal">
                <div className="ink-num">2026</div>
                <p className="ink-lbl">founded — San Francisco, California</p>
              </div>
              <div className="ink-counter ink-reveal">
                <div className="ink-num">100%</div>
                <p className="ink-lbl">ESOP transitions — employees own the whole company</p>
              </div>
              <div className="ink-counter ink-reveal">
                <div className="ink-num">$75K–$125K</div>
                <p className="ink-lbl">
                  fixed Managed fee, by EBITDA tier — published, never a percentage
                </p>
              </div>
              <div className="ink-counter ink-reveal">
                <div className="ink-num">120</div>
                <p className="ink-lbl">days from Documents-Ready to close</p>
              </div>
            </div>
            <p className="ink-section-lede ink-reveal" style={{ marginTop: 56 }}>
              Self Guided is $3,000, one time — and the full $3,000 is credited toward a
              Managed engagement.
            </p>
          </div>
        </section>

        <section className="ink-light ink-section-pad">
          <div className="ink-wrap">
            <p className="ink-kicker ink-reveal">Media contact</p>
            <h2 className="ink-reveal">Media contact</h2>
            <p className="ink-section-lede ink-reveal">
              <a href="mailto:Stefano.stokes@forhemit.com">Stefano.stokes@forhemit.com</a>
              {" · "}
              <a href="tel:+15104054330">(510) 405-4330</a>
              {" · "}
              <a href="/about">forhemit.com/about</a>
            </p>
          </div>
        </section>

        <HomeInkFooter />
        <HomeInkEffects />
      </div>
    </HomeModalProvider>
  );
}
