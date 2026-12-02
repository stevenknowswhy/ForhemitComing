import type { Metadata } from "next";
import Link from "next/link";
import "../../home/styles/home-ink.css";
import "../education.css";

export const metadata: Metadata = {
  title: "Start Here: An ESOP in Five Minutes",
  alternates: { canonical: "/education/start-here" },
  description:
    "In five minutes, you will be able to say what an ESOP is in one sentence — and name three things it is not.",
  openGraph: {
    title: "Start Here: An ESOP in Five Minutes",
    description:
      "In five minutes, you will be able to say what an ESOP is in one sentence — and name three things it is not.",
  },
};

export default function StartHerePage() {
  return (
    <div className="home-ink edu">
      <section className="ink-page-hero">
        <div className="ink-wrap">
          <p className="ink-kicker">ESOP Education · Level 0</p>
          <h1>Start here: an ESOP in five minutes</h1>
          <p className="ink-section-lede">
            <strong>
              In five minutes, you will be able to say what an ESOP is in one sentence — and name
              three things it is not.
            </strong>
          </p>
          <p className="edu-strapline">
            An ESOP is a retirement plan that buys company stock and holds it in a trust, so
            employees build an ownership stake over time without paying for it.
          </p>
          <p className="ink-section-lede">
            A trust is a legal holder: it owns the shares on employees&rsquo; behalf, and a trustee
            — the person legally responsible for acting in employees&rsquo; interests — looks after
            them. Shares are <em>allocated</em> (credited) to each employee&rsquo;s individual
            account in the plan, usually based on pay, and the value is paid out when the employee
            leaves or retires.
          </p>
        </div>
      </section>

      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <h2>An ESOP is — and is not</h2>
          <div className="edu-strip">
            <div className="edu-strip-col">
              <h3>An ESOP is</h3>
              <ul>
                <li>A retirement plan that holds company stock for employees</li>
                <li>A way for an owner to sell the company and be paid fair market value</li>
                <li>Financed by the company, over time</li>
                <li>
                  A tax-structured sale — for some sellers, tax on the gain can be <em>deferred</em>
                </li>
                <li>Run day to day by the company&rsquo;s board and management, as before</li>
                <li>Ownership held in a trust, in individual retirement accounts</li>
              </ul>
            </div>
            <div className="edu-strip-col edu-strip-not">
              <h3>An ESOP is not</h3>
              <ul>
                <li>A plan employees pay into to buy their shares — employees pay nothing</li>
                <li>The owner giving the company away</li>
                <li>A debt employees take on</li>
                <li>A tax-free sale</li>
                <li>Employees voting on day-to-day decisions</li>
                <li>A co-op, where members own and vote directly, one member, one vote</li>
              </ul>
            </div>
          </div>
          <div className="edu-body">
            <p>
              <em>
                Fair market value: the price set by an independent appraiser — see the{" "}
                <Link href="/education/glossary">Glossary</Link>. The tax line above is the short
                version; Lesson 2.3 covers taxes in full. State treatment of a §1042 election
                varies by state — check yours with your own tax adviser.
              </em>
            </p>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <h2>How the purchase works, in one picture</h2>
          <figure className="edu-visual">
            <svg
              viewBox="0 0 900 340"
              role="img"
              aria-label="Diagram: the owner sells company shares to the ESOP trust, which buys and holds the shares; shares are credited over time to employees' individual retirement accounts; the company funds the purchase over time — a bank loan and/or a note to the seller, repaid from company earnings."
            >
              <defs>
                <marker
                  id="edu-arrow"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#2e7d52" />
                </marker>
              </defs>
              <rect x="20" y="50" width="250" height="120" rx="14" fill="none" stroke="#14201a" strokeWidth="1.5" />
              <rect x="325" y="50" width="250" height="120" rx="14" fill="none" stroke="#14201a" strokeWidth="1.5" />
              <rect x="630" y="50" width="250" height="120" rx="14" fill="none" stroke="#14201a" strokeWidth="1.5" />
              <text x="145" y="98" textAnchor="middle" fontSize="19" fontWeight="700" fill="#14201a">
                The owner
              </text>
              <text x="145" y="128" textAnchor="middle" fontSize="15" fill="#4a5a50">
                sells company shares
              </text>
              <text x="450" y="98" textAnchor="middle" fontSize="19" fontWeight="700" fill="#14201a">
                The ESOP trust
              </text>
              <text x="450" y="128" textAnchor="middle" fontSize="15" fill="#4a5a50">
                buys and holds the shares
              </text>
              <text x="755" y="98" textAnchor="middle" fontSize="19" fontWeight="700" fill="#14201a">
                Employees
              </text>
              <text x="755" y="128" textAnchor="middle" fontSize="15" fill="#4a5a50">
                individual retirement accounts
              </text>
              <line x1="270" y1="110" x2="325" y2="110" stroke="#2e7d52" strokeWidth="2" markerEnd="url(#edu-arrow)" />
              <line x1="575" y1="110" x2="630" y2="110" stroke="#2e7d52" strokeWidth="2" markerEnd="url(#edu-arrow)" />
              <text x="297" y="92" textAnchor="middle" fontSize="13" fill="#2e7d52">
                shares
              </text>
              <text x="602" y="80" textAnchor="middle" fontSize="13" fill="#2e7d52">
                shares credited
              </text>
              <text x="602" y="98" textAnchor="middle" fontSize="13" fill="#2e7d52">
                over time
              </text>
              <path
                d="M 755 170 L 755 225 L 145 225 L 145 182"
                fill="none"
                stroke="#2e7d52"
                strokeWidth="2"
                markerEnd="url(#edu-arrow)"
              />
              <text x="450" y="262" textAnchor="middle" fontSize="14" fill="#14201a">
                The company funds the purchase over time — a bank loan and/or a note to the seller,
              </text>
              <text x="450" y="286" textAnchor="middle" fontSize="14" fill="#14201a">
                repaid from company earnings.
              </text>
            </svg>
          </figure>
          <div className="edu-body">
            <p>
              That is the whole machine. The owner sells to the trust, not to the employees directly.
              The company funds the purchase over time, so the business itself — not its staff —
              pays for the change of ownership. Who negotiates the price, how the financing is
              structured, and what happens after the sale are Lessons 1.3 and 2.2 — both arrive with
              Phase B. You do not need them to understand what an ESOP is.
            </p>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <h2>Myth → Reality</h2>
          <div className="ink-compare-grid ink-grid-2">
            <article className="ink-compare-card">
              <h3>Myth</h3>
              <ul>
                <li>
                  &ldquo;An ESOP means my employees have to come up with the money to buy me
                  out.&rdquo;
                </li>
              </ul>
            </article>
            <article className="ink-compare-card ink-featured">
              <h3>Reality</h3>
              <ul>
                <li>
                  Employees pay nothing. The company funds the plan, and the trust buys the shares.
                  An ESOP is a benefit the company provides — closer to a pension contribution than
                  to staff raising a purchase price. (The National Center for Employee Ownership
                  states it the same way: employees do not purchase the shares; the company provides
                  them as a benefit.)
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <h2>One company you will meet throughout</h2>
          <div className="edu-callout">
            <p>
              <span className="edu-badge">Fictional</span>
            </p>
            <p>
              <strong>Meridian Fabrication is fictional.</strong> It has $18M in revenue, $3.6M in
              profit before interest, tax, and depreciation (EBITDA), and 64 employees; its founder
              is 62 and thinking about stepping back. Every lesson in this journey uses
              Meridian&rsquo;s numbers, so valuation, financing, and taxes stay concrete instead of
              abstract.
            </p>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <h2>Which door is yours?</h2>
          <div className="ink-proof-grid">
            <article className="ink-proof-card">
              <h3>I own a business.</h3>
              <p>You are thinking about your exit, your price, and your people.</p>
              <Link className="ink-go" href="/education/what-is-an-esop">
                Continue in order: Lesson 1.1 — What is an ESOP?
              </Link>
            </article>
            <article className="ink-proof-card">
              <h3>I advise business owners.</h3>
              <p>
                You are a CPA, attorney, wealth manager, or broker, and a client has asked you about
                ESOPs — or you want to raise it with them.
              </p>
              <Link className="ink-go" href="/education/for-professionals">
                Start at For Professionals
              </Link>
              <p>then return here with your client.</p>
            </article>
            <article className="ink-proof-card">
              <h3>I work on transactions.</h3>
              <p>
                You are a trustee, valuation professional, lender, or ESOP practitioner, and you
                want process and fiduciary detail, not basics.
              </p>
              <p>
                <strong>Your track is Levels 2 and 3.</strong>
              </p>
            </article>
          </div>
          <div className="edu-body">
            <p>
              <em>
                Not sure? Stay on this path. The lessons are written so any reader can follow them
                in order.
              </em>
            </p>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <h2>Check yourself</h2>
          <div className="edu-check-list">
            <div className="edu-check-item">
              <p className="edu-check-q">
                In one sentence: what does the ESOP trust hold, and for whom?
              </p>
              <p className="edu-check-a">
                <strong>Answer:</strong> Company stock, held for employees, in their individual
                retirement accounts.
              </p>
            </div>
            <div className="edu-check-item">
              <p className="edu-check-q">Who pays for the shares — employees, or the company?</p>
              <p className="edu-check-a">
                <strong>Answer:</strong> The company, over time. Employees pay nothing.
              </p>
            </div>
            <div className="edu-check-item">
              <p className="edu-check-q">Name one thing an ESOP is not.</p>
              <p className="edu-check-a">
                <strong>Answer:</strong> Any one of — a tax-free sale, a co-op, a plan employees buy
                into, or the owner giving the company away.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="edu-next">
        <div className="ink-wrap">
          <h2>Next</h2>
          <Link className="edu-next-link" href="/education/what-is-an-esop">
            Lesson 1.1 — What is an ESOP?
          </Link>
          <p>
            The same definition, slowed down: what &ldquo;qualified retirement plan&rdquo; means, and
            why the trust matters.
          </p>
        </div>
      </section>

      <section className="edu-sources">
        <div className="ink-wrap">
          <h2>Sources</h2>
          <ul>
            <li>
              Internal Revenue Code §4975(e)(7) — the legal definition of an ESOP — via the IRS,{" "}
              <em>ESOP Listing of Required Modifications</em> (Rev. Proc. 2017-41).
            </li>
            <li>
              National Center for Employee Ownership (NCEO), <em>An Introduction to ESOPs</em>, 20th
              edition (2023), Chapter 1 — definition, trust structure, and how ESOPs are funded.
            </li>
            <li>
              NCEO, &ldquo;How an Employee Stock Ownership Plan (ESOP) Works&rdquo; — employees do
              not purchase shares; the company funds the plan.
            </li>
          </ul>
          <p>
            <em>
              Disclaimer: This page is educational only. It is not tax, legal, or financial advice,
              and it is not an offer of any service. ESOPs are governed by ERISA and the Internal
              Revenue Code; talk to your own CPA, attorney, and advisors about your situation.
              Forhemit PBC, founded 2026 in San Francisco, CA — we are new, and we say so. Forhemit
              coordinates ESOP transitions; it does not provide valuation, lending, due diligence, or
              legal work — independent appraisers, trustees, lenders, and counsel do those.
            </em>
          </p>
        </div>
      </section>
    </div>
  );
}
