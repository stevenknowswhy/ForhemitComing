import type { Metadata } from "next";
import Link from "next/link";
import { ogMetadata } from "@/lib/og";
import "../../home/styles/home-ink.css";
import "../education.css";

const title = "What Is an ESOP?";
const description =
  "By the end of this page you will be able to say, in one sentence, what an ESOP is — and explain how the shares actually get to employees.";

export const metadata: Metadata = {
  title,
  description,
  ...ogMetadata({
    file: "og-image.png",
    title,
    description,
    path: "/education/what-is-an-esop",
  }),
};

/**
 * /education/what-is-an-esop — Lesson 1.1, ESOP Education Phase A.
 * Copy is the RULED draft of 2026-12-02, verbatim: drafting apparatus,
 * held notes and decision references do not render. The locked
 * plain-English definition in §1 and the §1042 state-treatment
 * placeholder sentence in §7 are carried exactly as ruled.
 */
export default function WhatIsAnEsopPage() {
  return (
    <div className="home-ink edu">
      <section className="ink-page-hero">
        <div className="ink-wrap">
          <p className="ink-kicker">ESOP Education · Lesson 1.1</p>
          <h1>What is an ESOP?</h1>
          <p className="ink-section-lede">
            By the end of this page you will be able to say, in one sentence, what an ESOP is
            &mdash; and explain how the shares actually get to employees.
          </p>

          <div className="edu-strip">
            <div className="edu-strip-col">
              <h2>An ESOP IS</h2>
              <ul>
                <li>
                  a retirement plan that holds company stock in a trust, in individual accounts
                  for employees. The company funds it. Employees pay nothing for the shares in
                  their accounts.
                </li>
              </ul>
            </div>
            <div className="edu-strip-col edu-strip-not">
              <h2>An ESOP is NOT</h2>
              <ul>
                <li>
                  a stock-option plan, and not a profit-sharing plan with a new name. The
                  differences are mechanical, and they are explained below.
                </li>
              </ul>
            </div>
          </div>

          <figure className="edu-visual">
            <svg viewBox="0 0 1200 190" role="img" aria-label="Company, ESOP trust, employee accounts">
              <defs>
                <marker id="arr-dark" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#7fc79b" />
                </marker>
              </defs>
              <g fill="rgba(127,199,155,0.08)" stroke="#7fc79b" strokeWidth="1.5">
                <rect x="20" y="20" width="320" height="110" rx="14" />
                <rect x="440" y="20" width="320" height="110" rx="14" />
                <rect x="860" y="20" width="320" height="110" rx="14" />
              </g>
              <g stroke="#7fc79b" strokeWidth="2.5">
                <line x1="348" y1="75" x2="432" y2="75" markerEnd="url(#arr-dark)" />
                <line x1="768" y1="75" x2="852" y2="75" markerEnd="url(#arr-dark)" />
              </g>
              <g textAnchor="middle" fontFamily="inherit">
                <text x="180" y="72" fontSize="25" fontWeight="700" fill="#eef3f0">COMPANY</text>
                <text x="180" y="102" fontSize="16" fill="#b9c8bf">Funds the plan</text>
                <text x="600" y="72" fontSize="25" fontWeight="700" fill="#eef3f0">ESOP TRUST</text>
                <text x="600" y="102" fontSize="16" fill="#b9c8bf">Holds the shares</text>
                <text x="1020" y="72" fontSize="25" fontWeight="700" fill="#eef3f0">EMPLOYEE ACCOUNTS</text>
                <text x="1020" y="102" fontSize="16" fill="#b9c8bf">One account per employee</text>
              </g>
            </svg>
            <figcaption>
              The company funds a trust; the trust holds company shares in individual accounts
              for employees.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <p className="ink-kicker">Plain English first</p>
          <h2>1. The definition, in plain English first</h2>
          <div className="edu-body">
            <p>
              An ESOP is a retirement plan that buys company stock and holds it in a trust, so
              employees build an ownership stake over time without paying for it. ESOP is short
              for Employee Stock Ownership Plan.
            </p>
            <p>
              The company sets up a trust. That trust holds company shares. The shares are
              recorded in individual accounts for employees, and each account&rsquo;s value rises
              or falls with the value of the company. When an employee retires or leaves, they
              are paid the value of their account.
            </p>
            <p>
              That is the whole shape of it. Everything else in this lesson is the machinery
              underneath those three sentences &mdash; who puts the shares in, how they reach
              each person&rsquo;s account, and why this is not the same thing as stock options or
              profit-sharing.
            </p>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <p className="ink-kicker">In law</p>
          <h2>2. The definition, in law</h2>
          <div className="edu-body">
            <p>
              An ESOP is a retirement plan that buys company stock and holds it in a trust, so
              employees build an ownership stake over time without paying for it.
            </p>
            <p>
              In law, that plan is a <strong>qualified defined-contribution retirement plan</strong>.
            </p>
            <ul>
              <li>
                <strong>Qualified</strong> means the plan meets the requirements of the Internal
                Revenue Code (the Code) and is entitled to the tax treatment that follows from
                meeting them.
              </li>
              <li>
                <strong>Defined-contribution</strong> means the benefit is whatever accumulates
                in each person&rsquo;s account &mdash; contributions plus the change in share
                value. It is not a promised monthly amount, the way a traditional pension (a
                defined-benefit plan) promises one.
              </li>
            </ul>
          </div>

          <blockquote className="edu-callout">
            <p>
              The Code defines an ESOP at <strong>§4975(e)(7)</strong>: a defined-contribution
              plan that is a stock bonus plan qualified under §401(a) &mdash; or a stock bonus
              plan combined with a money purchase plan, both qualified under §401(a) &mdash;{" "}
              <strong>designed to invest primarily in qualifying employer securities</strong>.
            </p>
          </blockquote>

          <div className="edu-body">
            <p>
              ESOPs sit under the same retirement-plan law as 401(k) and profit-sharing plans
              &mdash; the Employee Retirement Income Security Act of 1974 (<strong>ERISA</strong>)
              and the Code &mdash; with additional ESOP-specific rules on top. The IRS oversees
              the tax qualification; the Department of Labor oversees the fiduciary side &mdash;
              the people who run the plan must act in the participants&rsquo; interests.
            </p>
          </div>

          <div className="ink-proof-grid ink-grid-4">
            <article className="ink-proof-card">
              <h3>Defined-contribution</h3>
              <p>The benefit is whatever accumulates in each person&rsquo;s account.</p>
            </article>
            <article className="ink-proof-card">
              <h3>Stock bonus plan, §401(a) qualified</h3>
              <p>A stock bonus plan that meets the requirements of the Internal Revenue Code.</p>
            </article>
            <article className="ink-proof-card">
              <h3>Designed to invest primarily</h3>
              <p>The statutory design requirement &mdash; not marketing language.</p>
            </article>
            <article className="ink-proof-card">
              <h3>In qualifying employer securities</h3>
              <p>The company&rsquo;s own stock.</p>
            </article>
          </div>

          <div className="edu-body">
            <p>Two boundaries follow from the legal definition:</p>
            <ul>
              <li>
                An ESOP can only hold the stock of a corporation, so ESOPs are a structure for{" "}
                <strong>C corporations and S corporations</strong> &mdash; the corporate forms
                that issue stock. Their tax treatments differ, and that difference gets its own
                lessons later (2.3 and 3.3).
              </li>
              <li>
                &ldquo;Designed to invest primarily in employer stock&rdquo; is not marketing
                language. It is the statutory design requirement that separates an ESOP from
                every other retirement plan in this lesson.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <p className="ink-kicker">The trust</p>
          <h2>3. How the shares get in &mdash; the trust</h2>
          <div className="edu-body">
            <p>
              A company creates an <strong>employee stock ownership trust</strong> (often
              shortened to ESOP trust). A <strong>trustee</strong> &mdash; a person or institution
              with fiduciary duties under ERISA to act solely in the participants&rsquo; interests
              &mdash; holds the shares in that trust for employees.
            </p>
            <p>The trust is funded in one or a combination of three ways:</p>
            <ol>
              <li>The company <strong>contributes shares</strong> to the trust.</li>
              <li>
                The company <strong>contributes cash</strong>, and the trust uses it to buy shares
                &mdash; including shares from an owner who is selling.
              </li>
              <li>
                The trust <strong>borrows money to buy shares</strong>, and the company makes
                contributions to the plan over time so the loan can be repaid. This is a{" "}
                <strong>leveraged ESOP</strong>, and the loan has its own statutory basis &mdash;
                an <strong>exempt loan</strong> under §4975(d)(3). Lesson 1.3 walks through a sale
                step by step, and Lesson 2.2 covers the financing in full.
              </li>
            </ol>
            <p>Notice who is missing from all three routes: the employee&rsquo;s wallet.</p>
          </div>

          <blockquote className="edu-callout">
            <p>
              <strong>
                Company contributions, not employees, fund the plan. Employees do not purchase
                the shares in their ESOP accounts.
              </strong>
            </p>
          </blockquote>

          <figure className="edu-visual">
            <svg viewBox="0 0 1200 300" role="img" aria-label="Three funding routes converging on one ESOP trust">
              <defs>
                <marker id="arr-light" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#2e7d52" />
                </marker>
              </defs>
              <g fill="#ffffff" stroke="rgba(20,32,26,0.35)" strokeWidth="1.5">
                <rect x="20" y="18" width="440" height="66" rx="12" />
                <rect x="20" y="112" width="440" height="66" rx="12" />
                <rect x="20" y="206" width="440" height="66" rx="12" />
              </g>
              <rect x="770" y="82" width="400" height="136" rx="14" fill="rgba(46,125,82,0.07)" stroke="#2e7d52" strokeWidth="2" />
              <g stroke="#2e7d52" strokeWidth="2.5" fill="none">
                <path d="M 468 51 C 580 51, 640 120, 762 138" markerEnd="url(#arr-light)" />
                <path d="M 468 145 L 762 150" markerEnd="url(#arr-light)" />
                <path d="M 468 239 C 580 239, 640 185, 762 164" markerEnd="url(#arr-light)" />
              </g>
              <g fontFamily="inherit" fill="#14201a">
                <text x="42" y="58" fontSize="19" fontWeight="700">Company contributes shares</text>
                <text x="42" y="140" fontSize="19" fontWeight="700">Company contributes cash</text>
                <text x="42" y="164" fontSize="15" fill="rgba(20,32,26,0.6)">the trust uses it to buy shares</text>
                <text x="42" y="234" fontSize="19" fontWeight="700">Trust borrows money to buy shares</text>
                <text x="42" y="258" fontSize="15" fill="rgba(20,32,26,0.6)">shares held first in a suspense account</text>
                <text x="970" y="140" fontSize="26" fontWeight="700" textAnchor="middle">ESOP TRUST</text>
                <text x="970" y="172" fontSize="16" textAnchor="middle" fill="rgba(20,32,26,0.6)">A trustee holds the shares</text>
                <text x="970" y="196" fontSize="16" textAnchor="middle" fill="rgba(20,32,26,0.6)">for employees</text>
              </g>
            </svg>
            <figcaption>
              Three funding routes &mdash; shares in, cash in, borrowed purchase &mdash;
              converging on one trust.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <p className="ink-kicker">Allocation</p>
          <h2>4. How the shares reach each person &mdash; allocation</h2>
          <div className="edu-body">
            <p>
              Shares in the trust are <strong>allocated</strong> &mdash; recorded &mdash; to{" "}
              <strong>individual accounts</strong> for employees who are participants in the plan.
              Each participant has an account, and an account balance, in the same way a 401(k)
              participant does. The difference is what the account holds: primarily, the
              company&rsquo;s own stock.
            </p>
            <ul>
              <li>
                Allocation is typically based on <strong>relative pay</strong>: broadly, an
                employee whose pay is 2% of the plan&rsquo;s covered payroll receives about 2% of
                that year&rsquo;s allocation. The plan document sets the formula.
              </li>
              <li>
                In a leveraged ESOP, the borrowed purchase is held first in a{" "}
                <strong>suspense account</strong> inside the trust. As the loan is repaid, shares
                are released from suspense and allocated to participants&rsquo; accounts over time
                &mdash; employees build their balances as the debt comes down.
              </li>
              <li>
                Accounts <strong>vest over time</strong> &mdash; vesting is the process by which
                the balance becomes fully the employee&rsquo;s to take with them. The schedules,
                and what happens at departure, retirement, and diversification, are Lesson
                1.5&rsquo;s subject. This lesson&rsquo;s point is simpler: an ESOP account is a
                real, individual, stated balance &mdash; not a collective promise and not a vote
                in a co-operative.
              </li>
            </ul>
          </div>

          <figure className="edu-visual">
            <svg viewBox="0 0 1200 230" role="img" aria-label="Shares released from a suspense account into individual accounts">
              <defs>
                <marker id="arr-light-4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#2e7d52" />
                </marker>
              </defs>
              <g fill="#ffffff" stroke="rgba(20,32,26,0.35)" strokeWidth="1.5">
                <rect x="20" y="45" width="330" height="120" rx="14" />
                <rect x="435" y="45" width="330" height="120" rx="14" />
                <rect x="850" y="45" width="330" height="120" rx="14" />
              </g>
              <g stroke="#2e7d52" strokeWidth="2.5">
                <line x1="358" y1="105" x2="427" y2="105" markerEnd="url(#arr-light-4)" />
                <line x1="773" y1="105" x2="842" y2="105" markerEnd="url(#arr-light-4)" />
              </g>
              <g fontFamily="inherit" fill="#14201a" textAnchor="middle">
                <text x="185" y="98" fontSize="21" fontWeight="700">SUSPENSE ACCOUNT</text>
                <text x="185" y="128" fontSize="15" fill="rgba(20,32,26,0.6)">shares bought with the loan,</text>
                <text x="185" y="150" fontSize="15" fill="rgba(20,32,26,0.6)">not yet allocated</text>
                <text x="600" y="98" fontSize="21" fontWeight="700">INDIVIDUAL ACCOUNTS</text>
                <text x="600" y="128" fontSize="15" fill="rgba(20,32,26,0.6)">shares allocated to you,</text>
                <text x="600" y="150" fontSize="15" fill="rgba(20,32,26,0.6)">typically based on relative pay</text>
                <text x="1015" y="98" fontSize="21" fontWeight="700">ACCOUNT VALUE</text>
                <text x="1015" y="128" fontSize="15" fill="rgba(20,32,26,0.6)">shares × the current</text>
                <text x="1015" y="150" fontSize="15" fill="rgba(20,32,26,0.6)">per-share value</text>
              </g>
              <text x="392" y="88" fontSize="13" textAnchor="middle" fill="#2e7d52">released as</text>
              <text x="392" y="128" fontSize="13" textAnchor="middle" fill="#2e7d52">the loan is repaid</text>
            </svg>
            <figcaption>
              As the loan is repaid, shares are released from suspense and allocated to
              participants&rsquo; accounts over time.
            </figcaption>
          </figure>

          <h3 className="edu-h3">Inside the trust</h3>
          <div className="edu-table-wrap">
            <table className="edu-table">
              <tbody>
                <tr>
                  <th scope="row">Suspense account</th>
                  <td>Shares bought with the loan, not yet allocated</td>
                </tr>
                <tr>
                  <th scope="row">Your individual account</th>
                  <td>Shares allocated to you, vesting over time</td>
                </tr>
                <tr>
                  <th scope="row">Your account value</th>
                  <td>
                    Shares × the current per-share value, set by an independent valuation
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="edu-body">
            <p>
              <strong>Who sets the per-share value?</strong> For a company whose stock is not
              publicly traded, an <strong>independent appraiser</strong> values the stock, and the
              trustee &mdash; who must pay no more than <strong>adequate consideration</strong>,
              meaning fair market value determined in good faith &mdash; relies on that valuation.
              Valuation gets its own lesson (2.1). For this lesson: the number on an account
              statement is not chosen by the owner, and it is not chosen by the employees.
            </p>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <p className="ink-kicker">Worked example</p>
          <h2>5. Meridian Fabrication, in this machinery</h2>

          <div className="edu-callout">
            <span className="edu-badge">Fictional</span>
            <p>
              Meridian Fabrication is a fictional company, used throughout these lessons: $18M
              revenue, $3.6M EBITDA, 64 employees, founder age 62.
            </p>
          </div>

          <div className="edu-body">
            <p>
              Picture Meridian&rsquo;s founder deciding to sell to an ESOP. In the terms of this
              lesson, here is what would exist the day after the plan is set up &mdash; before any
              question of price, tax, or timeline:
            </p>
            <ul>
              <li>
                A <strong>plan document</strong> stating that Meridian&rsquo;s plan is an ESOP,
                designed to invest primarily in Meridian stock.
              </li>
              <li>
                A <strong>trust</strong>, with a trustee who owes fiduciary duties to
                Meridian&rsquo;s 64 employees as plan participants &mdash; not to the founder.
              </li>
              <li>
                A route by which Meridian shares reach that trust: contributed, bought with
                contributed cash, or bought with a loan the company helps repay.
              </li>
              <li>
                <strong>Individual accounts</strong> for participating employees, receiving
                allocations over time, typically in proportion to pay.
              </li>
              <li>
                An <strong>independent valuation</strong> of Meridian&rsquo;s stock, because
                accounts holding private-company stock need a defensible per-share value.
              </li>
            </ul>
            <p>
              What Meridian&rsquo;s employees would <em>not</em> have: shares in their own names
              that they can sell tomorrow, a bill for buying in, or stock options to exercise.
              They would have retirement accounts holding Meridian stock &mdash; which is exactly,
              and only, what an ESOP promises.
            </p>
          </div>

          <figure className="edu-visual">
            <svg viewBox="0 0 1200 190" role="img" aria-label="Meridian Fabrication snapshot: plan, trust, funding route, individual accounts, independent valuation">
              <g fill="#ffffff" stroke="rgba(20,32,26,0.35)" strokeWidth="1.5">
                <rect x="10" y="30" width="220" height="120" rx="14" />
                <rect x="252" y="30" width="220" height="120" rx="14" />
                <rect x="494" y="30" width="220" height="120" rx="14" />
                <rect x="736" y="30" width="220" height="120" rx="14" />
                <rect x="978" y="30" width="212" height="120" rx="14" />
              </g>
              <g fontFamily="inherit" fill="#14201a" textAnchor="middle">
                <text x="120" y="98" fontSize="20" fontWeight="700">Plan</text>
                <text x="362" y="98" fontSize="20" fontWeight="700">Trust + trustee</text>
                <text x="604" y="98" fontSize="20" fontWeight="700">Funding route</text>
                <text x="846" y="86" fontSize="20" fontWeight="700">Individual accounts</text>
                <text x="846" y="112" fontSize="16" fill="rgba(20,32,26,0.6)">× participants</text>
                <text x="1084" y="86" fontSize="20" fontWeight="700">Independent</text>
                <text x="1084" y="112" fontSize="20" fontWeight="700">valuation</text>
              </g>
            </svg>
            <figcaption>
              What would exist at Meridian the day after the plan is set up &mdash; before any
              question of price, tax, or timeline.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <p className="ink-kicker">Myth &rarr; Reality</p>
          <h2>6. Myth &rarr; Reality</h2>

          <div className="edu-callout">
            <p>
              <strong>MYTH:</strong> &ldquo;An ESOP is a stock-option plan &mdash; or just
              profit-sharing by another name.&rdquo;
            </p>
            <p>
              <strong>REALITY:</strong> They are different machines.
            </p>
          </div>

          <div className="edu-body">
            <p>
              A <strong>stock option</strong> is a <em>right to buy</em> shares later at a set
              price. The employee must choose to exercise it and pay that price, and an option plan
              is an equity-compensation arrangement &mdash; not a qualified retirement plan holding
              stock in a trust.
            </p>
            <p>
              A <strong>profit-sharing plan</strong> <em>is</em> in the same family &mdash; a
              qualified defined-contribution retirement plan, funded by employer contributions. But
              a profit-sharing plan is not designed to invest primarily in employer stock, carries
              no ESOP-specific seller or dividend tax rules, and &mdash; the sharpest mechanical
              difference &mdash; <strong>only an ESOP can borrow money on the credit of the company
              to buy employer stock</strong> (the exempt loan, §4975(d)(3)).
            </p>
            <p>
              An ESOP borrows the retirement plan&rsquo;s legal form and then adds a statutory
              mandate no sibling plan has: hold the company&rsquo;s own stock, in trust, in
              individual accounts.
            </p>
          </div>

          <div className="edu-table-wrap">
            <table className="edu-table">
              <thead>
                <tr>
                  <th scope="col">Question</th>
                  <th scope="col">ESOP</th>
                  <th scope="col">Stock options</th>
                  <th scope="col">Profit-sharing</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">What does the employee receive?</th>
                  <td>An account balance in a trust, holding employer stock</td>
                  <td>A right to buy shares later at a set price, if they choose and pay</td>
                  <td>An account, usually diversified investments / cash-based allocation</td>
                </tr>
                <tr>
                  <th scope="row">Who pays for the shares?</th>
                  <td>
                    Company contributions fund the plan; employee pays nothing to acquire ESOP
                    shares
                  </td>
                  <td>Employee pays the exercise price to acquire shares</td>
                  <td>Employer contributions, but not required to be invested in employer stock</td>
                </tr>
                <tr>
                  <th scope="row">Must it hold mainly employer stock?</th>
                  <td>Yes &mdash; statutory design requirement, §4975(e)(7)</td>
                  <td>
                    No &mdash; it is an equity-compensation grant, not a retirement plan trust
                    holding stock
                  </td>
                  <td>No &mdash; may hold some employer stock, not designed primarily to</td>
                </tr>
                <tr>
                  <th scope="row">Can it borrow on company credit to buy stock?</th>
                  <td>Yes &mdash; exempt loan, §4975(d)(3)</td>
                  <td>No</td>
                  <td>No</td>
                </tr>
                <tr>
                  <th scope="row">Is it a qualified retirement plan?</th>
                  <td>Yes, §401(a)</td>
                  <td>No (equity compensation)</td>
                  <td>Yes, §401(a)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <p className="ink-kicker">Not covered here</p>
          <h2>7. What this lesson has deliberately not covered</h2>
          <div className="edu-body">
            <p>An honest map of the borders, so nothing here is mistaken for the whole subject:</p>
            <ul>
              <li>
                <strong>What an ESOP is not</strong>, in full &mdash; that is the next lesson, 1.2,
                and it is the natural place to test what you have just read.
              </li>
              <li>
                <strong>How a sale actually proceeds</strong>, step by step (Lesson 1.3),{" "}
                <strong>whether your company is ready</strong> (Lesson 1.4), and{" "}
                <strong>what employees receive over a career</strong> (Lesson 1.5).
              </li>
              <li>
                <strong>Taxes</strong> &mdash; including §1042, which is a capital-gains{" "}
                <strong>deferral</strong>, never &ldquo;tax-free&rdquo; &mdash; are Lessons 2.3 and
                3.2. No tax claim is made in this lesson beyond &ldquo;qualified plans receive the
                tax treatment that follows from qualification.&rdquo; State treatment of a §1042
                election varies by state — check yours with your own tax adviser.
              </li>
              <li>
                <strong>Performance claims about ESOP companies</strong> are not made anywhere in
                this lesson.
              </li>
            </ul>
          </div>

          <figure className="edu-visual">
            <svg viewBox="0 0 1200 190" role="img" aria-label="Roadmap of topics this lesson has not covered">
              <g fill="#ffffff" stroke="rgba(20,32,26,0.35)" strokeWidth="1.5">
                <rect x="10" y="30" width="220" height="120" rx="14" />
                <rect x="252" y="30" width="220" height="120" rx="14" />
                <rect x="494" y="30" width="220" height="120" rx="14" />
                <rect x="736" y="30" width="220" height="120" rx="14" />
                <rect x="978" y="30" width="212" height="120" rx="14" />
              </g>
              <g fontFamily="inherit" fill="#14201a" textAnchor="middle">
                <text x="120" y="76" fontSize="19" fontWeight="700">Lesson 1.2</text>
                <text x="120" y="104" fontSize="15" fill="rgba(20,32,26,0.6)">What an ESOP is not</text>
                <text x="362" y="76" fontSize="19" fontWeight="700">Lesson 1.3</text>
                <text x="362" y="104" fontSize="15" fill="rgba(20,32,26,0.6)">How a sale proceeds</text>
                <text x="604" y="76" fontSize="19" fontWeight="700">Lesson 1.4</text>
                <text x="604" y="104" fontSize="15" fill="rgba(20,32,26,0.6)">Whether your company</text>
                <text x="604" y="126" fontSize="15" fill="rgba(20,32,26,0.6)">is ready</text>
                <text x="846" y="76" fontSize="19" fontWeight="700">Lesson 1.5</text>
                <text x="846" y="104" fontSize="15" fill="rgba(20,32,26,0.6)">What employees receive</text>
                <text x="846" y="126" fontSize="15" fill="rgba(20,32,26,0.6)">over a career</text>
                <text x="1084" y="76" fontSize="19" fontWeight="700">Lessons 2.3, 3.2</text>
                <text x="1084" y="104" fontSize="15" fill="rgba(20,32,26,0.6)">Taxes</text>
              </g>
            </svg>
            <figcaption>
              An honest map of the borders &mdash; each of these has its own lesson.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <p className="ink-kicker">Check yourself</p>
          <h2>Check yourself</h2>
          <div className="edu-check-list">
            <div className="edu-check-item">
              <p className="edu-check-q">1. In one sentence: what is an ESOP?</p>
              <p className="edu-check-a">
                An ESOP is a retirement plan that buys company stock and holds it in a trust, so
                employees build an ownership stake over time without paying for it. In law, it is
                a qualified defined-contribution retirement plan, defined at IRC §4975(e)(7),
                designed to invest primarily in the employer&rsquo;s stock, held in a trust and
                allocated to individual employee accounts.
              </p>
            </div>
            <div className="edu-check-item">
              <p className="edu-check-q">
                2. Who pays for the shares in an employee&rsquo;s ESOP account?
              </p>
              <p className="edu-check-a">
                The company, through its contributions to the plan (or by helping repay the
                plan&rsquo;s exempt loan). Employees do not purchase their ESOP shares.
              </p>
            </div>
            <div className="edu-check-item">
              <p className="edu-check-q">
                3. A colleague says: &ldquo;So it&rsquo;s basically stock options.&rdquo; Name one
                mechanical difference.
              </p>
              <p className="edu-check-a">
                options are a right to buy at a set price that the employee must pay to exercise,
                while an ESOP account is a funded balance the employee paid nothing for; or &mdash;
                an option plan is not a qualified retirement plan trust, an ESOP is; or &mdash;
                only an ESOP can borrow on company credit to buy employer stock.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="edu-sources">
        <div className="ink-wrap">
          <h2>Sources</h2>
          <p>
            <strong>Primary</strong>
          </p>
          <ul>
            <li>
              Internal Revenue Code §4975(e)(7) &mdash; ESOP definition; §4975(e)(8) and §409(l)
              &mdash; qualifying employer securities; §4975(d)(3) and Treas. Reg. §54.4975-7(b)
              &mdash; exempt loans.
            </li>
            <li>
              Internal Revenue Code §401(a) &mdash; qualified plans; §409(h), §409(o) &mdash; put
              option and distribution requirements cross-referenced by §4975(e)(7).
            </li>
            <li>
              ERISA §§3(18)(B), 404(a), 407(d)(6), 408(e) &mdash; ESOP definition, fiduciary
              duties, adequate consideration.
            </li>
            <li>
              IRS, &ldquo;Employee Stock Ownership Plans (ESOPs)&rdquo; and ESOP Listing of
              Required Modifications (Rev. Proc. 2017-41) &mdash; definition and plan-language
              requirements.
            </li>
            <li>
              U.S. Department of Labor, EBSA &mdash; fact sheet on adequate consideration and ESOP
              fiduciary valuation (January 16, 2025). Caveat: the DOL&rsquo;s January 2025
              proposed adequate-consideration regulations were withdrawn; this material is cited
              for the adequate-consideration framework only and is not cited as law.
            </li>
          </ul>
          <p>
            <strong>Authoritative secondary</strong>
          </p>
          <ul>
            <li>
              National Center for Employee Ownership (NCEO), <em>An Introduction to ESOPs</em>,
              20th ed. (2023), Ch. 1; &ldquo;How an Employee Stock Ownership Plan (ESOP)
              Works&rdquo;; &ldquo;How ESOPs, Profit Sharing and Stock Bonus Plans Differ as EO
              Vehicles.&rdquo;
            </li>
            <li>
              Congressional Research Service, <em>Employee Stock Ownership Plans (ESOPs):
              Background and Policy</em> (R49521) &mdash; employer-funding and corporate-form
              points.
            </li>
          </ul>
          <p>
            Disclaimer: This lesson is educational only. It is not tax, legal, or financial advice,
            and it does not describe any specific company&rsquo;s plan. ESOPs are governed by the
            plan document, the Internal Revenue Code, and ERISA &mdash; consult your own ERISA
            counsel, CPA, and advisors about your situation.
          </p>
          <p>
            About Forhemit, for context only: Forhemit PBC, founded 2026 &mdash; we are new, and we
            say so. Forhemit coordinates ESOP transitions; it does not provide valuation, lending,
            due diligence, or legal work &mdash; independent appraisers, trustees, lenders, and
            counsel do those.
          </p>
        </div>
      </section>

      <section className="edu-next">
        <div className="ink-wrap">
          <h2>Next step</h2>
          <p>Next lesson: 1.2 &mdash; What an ESOP Is Not</p>
          <Link className="edu-next-link" href="/education/what-an-esop-is-not">
            What an ESOP Is Not &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
