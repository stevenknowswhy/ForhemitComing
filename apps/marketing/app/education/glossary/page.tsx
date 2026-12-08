import type { Metadata } from "next";
import Link from "next/link";
import { ogMetadata } from "@/lib/og";
import "../../home/styles/home-ink.css";
import "../education.css";
import GlossaryClient from "./GlossaryClient";

const description =
  "Every term used in ESOP Education, defined in plain English in one place — ESOP, trustee, seller note, §1042 and more, grouped and sourced.";

export const metadata: Metadata = {
  title: "Glossary",
  description,
  ...ogMetadata({
    file: "og-image.png",
    title: "Glossary | ESOP Education",
    description:
      "Every term used in ESOP Education, defined in plain English in one place — grouped entries with their primary sources.",
    path: "/education/glossary",
  }),
};

export default function GlossaryPage() {
  return (
    <div className="home-ink edu">
      <header className="ink-page-hero">
        <div className="ink-wrap">
          <p className="ink-kicker">ESOP Education</p>
          <h1>Glossary</h1>
          <p className="ink-section-lede">
            Every term used in ESOP Education, defined in plain English in one
            place. Lessons link here the first time a term appears &mdash; you
            never have to leave a lesson to guess. Educational only; the
            statute and your plan document govern.
          </p>
          <div className="edu-strip">
            <div className="edu-strip-col">
              <h2>A glossary entry is</h2>
              <ul>
                <li>
                  A plain-English definition with its primary source.
                </li>
              </ul>
            </div>
            <div className="edu-strip-col edu-strip-not">
              <h2>It is not</h2>
              <ul>
                <li>
                  Legal advice, a substitute for the plan document, or a
                  promise about your transaction.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </header>

      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <GlossaryClient />
        </div>
      </section>

      <section className="edu-sources">
        <div className="ink-wrap">
          <h2>Sources</h2>
          <p>
            IRC &sect;4975(e)(7)&ndash;(8), &sect;4975(d)(3), &sect;1042,
            &sect;409(p), &sect;401(a)(28), &sect;409(h), &sect;409(o),
            &sect;&sect;1381&ndash;1388 &middot; ERISA &sect;&sect;3(18),
            3(21), 402&ndash;404, 408(e) &middot; 26 CFR
            &sect;&sect;54.4975-11(d)(5), 1.409(p)-1 &middot; IRS, Employee
            Stock Ownership Plans (ESOPs) &middot; SBA SOP 50 10 &middot; NCEO
            and ESOP Association (secondary explainers) &middot; Democracy at
            Work Institute (worker-cooperative definition, secondary) &middot;
            Canonical Pack &mdash; Forhemit Education Phase A (v1, 2026-12-01)
            for Forhemit terms.
          </p>
          <p>
            Educational only &mdash; not tax, legal, or financial advice.
            Consult your own advisors.
          </p>
        </div>
      </section>

      <section className="edu-next">
        <div className="ink-wrap">
          <Link className="edu-next-link" href="/education/start-here">
            Back to Start Here &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
