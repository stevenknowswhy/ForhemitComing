import type { Metadata } from "next";
import Link from "next/link";
import "../home/styles/home-ink.css";
import "./education.css";

export const metadata: Metadata = {
  title: "ESOP Education",
  alternates: { canonical: "/education" },
  description:
    "An ESOP is a retirement plan that buys company stock and holds it in a trust, so employees build an ownership stake over time without paying for it. This section teaches the whole subject in order — free, in plain English, with sources on every page.",
  openGraph: {
    title: "ESOP Education",
    description:
      "An ESOP is a retirement plan that buys company stock and holds it in a trust, so employees build an ownership stake over time without paying for it. This section teaches the whole subject in order — free, in plain English, with sources on every page.",
  },
};

export default function EducationHubPage() {
  return (
    <div className="home-ink edu">
      {/* Block 1 — Hero + Is / Is Not strip */}
      <section className="ink-page-hero">
        <div className="ink-wrap">
          <p className="ink-kicker">Education</p>
          <h1>ESOP Education</h1>
          <p className="edu-strapline">What an ESOP is. And what it is not.</p>
          <p className="ink-section-lede">
            An ESOP is a retirement plan that buys company stock and holds it in a trust, so
            employees build an ownership stake over time without paying for it.
          </p>
          <p className="ink-section-lede">
            This section teaches the whole subject in order, from that sentence to the advanced
            mechanics &mdash; free, in plain English, with sources on every page.
          </p>

          <div className="edu-strip">
            <div className="edu-strip-col">
              <h3>An ESOP is</h3>
              <ul>
                <li>Funded by the company &mdash; employees pay nothing for their shares</li>
                <li>
                  A qualified retirement plan under federal law (ERISA), designed to invest
                  primarily in the employer&rsquo;s own stock
                </li>
                <li>
                  A way for an owner to sell the business to its employees and be paid fair market
                  value &mdash; Forhemit&rsquo;s track is a 100% sale (partial sales are routed to
                  partners, not offered here)
                </li>
              </ul>
            </div>
            <div className="edu-strip-col edu-strip-not">
              <h3>An ESOP is not</h3>
              <ul>
                <li>Employees buying the company with their own money</li>
                <li>A stock-option plan, or a 401(k) with company stock in it</li>
                <li>
                  &ldquo;Tax-free&rdquo; &mdash; the best-known tax benefit, §1042,{" "}
                  <em>defers</em> capital-gains tax; it does not erase it
                </li>
              </ul>
            </div>
          </div>

          <p style={{ marginTop: "26px", fontSize: "15px", color: "var(--ink-paper-dim)" }}>
            New to the word? Every term on this page is in the{" "}
            <Link href="/education/glossary" style={{ color: "#7fc79b" }}>
              Glossary
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Block 2 — How this journey works */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <p className="ink-kicker">How this journey works</p>
          <h2>How to use this journey</h2>
          <div className="edu-body">
            <ol>
              <li>
                <strong>Start at your level.</strong> Most owners start at Level 0 &mdash; it takes
                about five minutes. If you already advise on ESOPs, the map below shows you where
                to jump in.
              </li>
              <li>
                <strong>Go in order the first time.</strong> Each lesson uses only what the lessons
                before it have explained, and defines every term the first time it appears.
              </li>
              <li>
                <strong>Check yourself as you go.</strong> Lessons end with three short questions.
                If you can answer them, move on. If you can&rsquo;t, the lesson tells you where to
                re-read.
              </li>
            </ol>
            <p>
              Level 0 and the Phase A lessons of Level 1 are published now. The remaining Level 1
              lessons, and Levels 2 and 3, are shown on the map so you can see where the journey
              goes &mdash; they are in preparation and are not links yet.
            </p>
          </div>

          <figure className="edu-visual">
            <svg viewBox="0 0 640 240" role="img" aria-label="The journey: Level 0, Level 1, Level 2, Level 3">
              <line x1="80" y1="30" x2="80" y2="210" stroke="#2e7d52" strokeWidth="2" />
              <circle cx="80" cy="30" r="13" fill="#0f5132" />
              <circle cx="80" cy="90" r="13" fill="#2e7d52" />
              <circle cx="80" cy="150" r="13" fill="#2e7d52" opacity="0.55" />
              <circle cx="80" cy="210" r="13" fill="#2e7d52" opacity="0.3" />
              <text x="112" y="36" fontSize="16" fontWeight="700" fill="#14201a">
                Level 0 &mdash; Start Here
              </text>
              <text x="112" y="96" fontSize="16" fontWeight="700" fill="#14201a">
                Level 1 &mdash; The basics
              </text>
              <text x="112" y="156" fontSize="16" fontWeight="700" fill="#44524a">
                Level 2 &mdash; The deal
              </text>
              <text x="112" y="216" fontSize="16" fontWeight="700" fill="#44524a">
                Level 3 &mdash; Advanced
              </text>
            </svg>
            <figcaption>The journey: Level 0, Level 1, Level 2, Level 3.</figcaption>
          </figure>
        </div>
      </section>

      {/* Block 3 — Three doors */}
      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <p className="ink-kicker">Three doors</p>
          <h2>Find your door &mdash; or just use the map.</h2>
          <p className="ink-section-lede">
            These are shortcuts, not separate sections. Every lesson is on the map below, whichever
            door you take, and you can switch at any time.
          </p>

          <div className="ink-proof-grid">
            <Link href="/education/start-here" className="ink-proof-card">
              <h3>For business owners</h3>
              <p>
                Start here if you own a business and are wondering what selling it to your
                employees would actually involve.
              </p>
              <p>
                Your route: <strong>Start Here → What is an ESOP? → What an ESOP Is Not</strong>
              </p>
              <span className="ink-go">Start the journey</span>
            </Link>
            <Link href="/education/for-professionals" className="ink-proof-card">
              <h3>For professionals &mdash; CPAs, attorneys, wealth managers, brokers</h3>
              <p>
                Start here if a client owns a business and you need to explain ESOPs accurately,
                spot a fit, and know where your role ends and a specialist&rsquo;s begins.
              </p>
              <p>
                Your route: <strong>the Professionals track</strong>
              </p>
              <span className="ink-go">Go to the Professionals track</span>
            </Link>
            <Link href="#level-3" className="ink-proof-card">
              <h3>For practitioners &mdash; trustees, valuation professionals, lenders, ESOP consultants</h3>
              <p>
                The advanced material written for you is Level 3: transaction structures, §1042 in
                depth, the S-corp ESOP, fiduciary process, and life after the close. It is in
                preparation (Phase C).
              </p>
              <p>For now, the map shows every Level 3 lesson and what it will cover.</p>
              <span className="ink-go">See the Level 3 map</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Blocks 4–6 — The journey map */}
      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <p className="ink-kicker">The journey map</p>
          <h2>The journey</h2>

          <div className="edu-level">
            <div className="edu-level-head">
              <h3>Level 0 · Start Here</h3>
            </div>
            <p className="edu-lesson-desc" style={{ marginTop: "10px" }}>
              <em>About 5 minutes. The whole subject in miniature.</em>
            </p>
            <div className="edu-lesson-list">
              <Link href="/education/start-here" className="edu-lesson">
                <span className="edu-lesson-num">Level 0</span>
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">Start Here</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    What an ESOP is in one sentence, the one diagram every lesson uses, and the
                    three things people most often get wrong about it.
                  </span>
                </span>
                <span className="edu-lesson-state">5 min</span>
              </Link>
            </div>
          </div>

          <div className="edu-level">
            <div className="edu-level-head">
              <h3>Level 1 · The basics</h3>
            </div>
            <p className="edu-lesson-desc" style={{ marginTop: "10px" }}>
              <em>
                What an ESOP is, what it is not, and whether your company could have one. Plain
                English throughout; no prior knowledge assumed.
              </em>
            </p>
            <div className="edu-lesson-list">
              <Link href="/education/what-is-an-esop" className="edu-lesson">
                <span className="edu-lesson-num">Lesson 1</span>
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">What is an ESOP?</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    The legal shape of the thing: a qualified retirement plan, a trust, and shares
                    allocated to employees&rsquo; accounts over time.
                  </span>
                </span>
              </Link>
              <Link href="/education/what-an-esop-is-not" className="edu-lesson">
                <span className="edu-lesson-num">Lesson 2</span>
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">What an ESOP is not</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    Not a co-op, not a 401(k), not employees paying out of pocket, not giving the
                    company away, not tax-free. The corrections, one by one.
                  </span>
                </span>
              </Link>
              <Link href="/education/is-my-company-ready" className="edu-lesson">
                <span className="edu-lesson-num">Lesson 4</span>
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">Is my company ready?</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    The honest screen: profitable, 20 or more employees, real revenue, leadership
                    that can run the company after the sale &mdash; and what to do if you are not
                    there yet.
                  </span>
                  <span className="edu-lesson-note" style={{ display: "block" }}>
                    (Lesson 4 in the full Level 1 sequence; Lessons 3 and 5 arrive with Phase B
                    &mdash; see below.)
                  </span>
                </span>
              </Link>
              <Link href="/education/esop-vs-coops" className="edu-lesson">
                <span className="edu-lesson-num">Lesson 6</span>
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">ESOP vs co-ops</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    Same family, different machine: how an ESOP compares with a worker co-op and
                    other co-ops &mdash; including why an ESOP has a well-known path of financing
                    vehicles and a co-op buyout usually has to assemble financing piece by piece.
                  </span>
                  <span className="edu-lesson-note" style={{ display: "block" }}>
                    (Lesson 6 in the full Level 1 sequence; Lessons 3 and 5 arrive with Phase B
                    &mdash; see below.)
                  </span>
                </span>
              </Link>
            </div>

            <h3 className="edu-h3">Also in Level 1 &mdash; in preparation (Phase B).</h3>
            <div className="edu-body">
              <p>
                These lessons are listed so you can see the full journey; they are not links yet:
              </p>
            </div>
            <div className="edu-lesson-list">
              <div className="edu-lesson edu-lesson-soon">
                <span className="edu-lesson-num">Lesson 3</span>
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">How a sale to an ESOP works</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    the transaction step by step, and who does what.
                  </span>
                </span>
                <span className="edu-lesson-state">In preparation</span>
              </div>
              <div className="edu-lesson edu-lesson-soon">
                <span className="edu-lesson-num">Lesson 5</span>
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">What employees actually get</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    accounts, vesting, and when the money is paid out.
                  </span>
                </span>
                <span className="edu-lesson-state">In preparation</span>
              </div>
            </div>
          </div>

          <div className="edu-level" id="level-2">
            <div className="edu-level-head">
              <h3>Level 2 · The deal</h3>
            </div>
            <p className="edu-lesson-desc" style={{ marginTop: "10px" }}>
              <em>
                For owners getting serious, and the professionals advising them. Numbers enter
                here.
              </em>
            </p>
            <div className="edu-body">
              <p>
                <strong>
                  In preparation &mdash; Phase B. These lessons are listed so you can see the full
                  journey; they are not links yet.
                </strong>
              </p>
            </div>
            <div className="edu-lesson-list">
              <div className="edu-lesson edu-lesson-soon">
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">Valuation</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    How fair market value is set by an independent appraiser, and why an ESOP price
                    is not an auction price.
                  </span>
                </span>
                <span className="edu-lesson-state">In preparation</span>
              </div>
              <div className="edu-lesson edu-lesson-soon">
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">Financing</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    How the purchase is paid for over time: bank debt, a seller note, and the
                    company&rsquo;s own earnings &mdash; and why lenders know this structure well.
                  </span>
                </span>
                <span className="edu-lesson-state">In preparation</span>
              </div>
              <div className="edu-lesson edu-lesson-soon">
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">Taxes</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    The three separate tax pictures &mdash; seller, company, employees &mdash;
                    including the S-corp ESOP tax shield and §1042 deferral, stated without the
                    phrase &ldquo;tax-free&rdquo; doing any work it shouldn&rsquo;t.
                  </span>
                </span>
                <span className="edu-lesson-state">In preparation</span>
              </div>
              <div className="edu-lesson edu-lesson-soon">
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">Governance and fiduciary duty</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    Who runs the company after the sale, what the trustee does, and what ERISA
                    requires.
                  </span>
                </span>
                <span className="edu-lesson-state">In preparation</span>
              </div>
              <div className="edu-lesson edu-lesson-soon">
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">Timeline and cost</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    What a transition costs, who pays it, and what &ldquo;120 days from
                    Documents-Ready&rdquo; does and does not promise.
                  </span>
                </span>
                <span className="edu-lesson-state">In preparation</span>
              </div>
            </div>
          </div>

          <div className="edu-level" id="level-3">
            <div className="edu-level-head">
              <h3>Level 3 · Advanced</h3>
            </div>
            <p className="edu-lesson-desc" style={{ marginTop: "10px" }}>
              <em>
                For practitioners and professionals: trustees, valuation professionals, lenders,
                ERISA counsel, CPAs &mdash; and owners who want the full mechanics.
              </em>
            </p>
            <div className="edu-body">
              <p>
                <strong>
                  In preparation &mdash; Phase C. These lessons are listed so you can see the full
                  journey; they are not links yet.
                </strong>
              </p>
            </div>
            <div className="edu-lesson-list">
              <div className="edu-lesson edu-lesson-soon">
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">Transaction structures</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    Leveraged and non-leveraged ESOPs, staged sales, and how shares are released as
                    a loan is repaid.
                  </span>
                </span>
                <span className="edu-lesson-state">In preparation</span>
              </div>
              <div className="edu-lesson edu-lesson-soon">
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">§1042 in depth</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    Eligibility, qualified replacement property, timing, and the ways a deferral can
                    be lost.
                  </span>
                </span>
                <span className="edu-lesson-state">In preparation</span>
              </div>
              <div className="edu-lesson edu-lesson-soon">
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">The S-corp ESOP</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    Why the tax shield is powerful, and the anti-abuse rules (§409(p)) that police
                    it.
                  </span>
                </span>
                <span className="edu-lesson-state">In preparation</span>
              </div>
              <div className="edu-lesson edu-lesson-soon">
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">Fiduciary process and the DOL</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    Adequate consideration, trustee process, and what enforcement has taught the
                    field.
                  </span>
                </span>
                <span className="edu-lesson-state">In preparation</span>
              </div>
              <div className="edu-lesson edu-lesson-soon">
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">After the close</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    The repurchase obligation, participant communication, and the annual cycle of a
                    mature ESOP.
                  </span>
                </span>
                <span className="edu-lesson-state">In preparation</span>
              </div>
              <div className="edu-lesson edu-lesson-soon">
                <span className="edu-lesson-main">
                  <span className="edu-lesson-title">ESOP vs the alternatives</span>
                  <span className="edu-lesson-desc" style={{ display: "block" }}>
                    Third-party sale, private equity, management buyout, co-op, employee ownership
                    trust, family succession &mdash; where each one wins, including where an ESOP
                    loses.
                  </span>
                </span>
                <span className="edu-lesson-state">In preparation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Block 7 — Meet Meridian */}
      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <p className="ink-kicker">Meet Meridian</p>
          <h2>One company, all the way through</h2>
          <div className="edu-body">
            <p>
              Abstract rules are hard to hold on to, so every lesson in this journey follows the
              same company:
            </p>
          </div>

          <div className="edu-callout">
            <span className="edu-badge">Fictional company</span>
            <p>
              <strong>Meridian Fabrication</strong> &mdash;{" "}
              <em>
                a fictional company, invented for this section. Any resemblance to a real business
                is a coincidence of round numbers.
              </em>
            </p>
            <p>
              <strong>What it makes:</strong> fabricated metal components (the kind of profitable,
              unglamorous business ESOPs suit)
            </p>
            <p>
              <strong>Revenue:</strong> $18M a year
            </p>
            <p>
              <strong>EBITDA:</strong> $3.6M a year
            </p>
            <p>
              <strong>Employees:</strong> 64
            </p>
            <p>
              <strong>The founder:</strong> 62, owns 100%, has no family successor, and does not
              want to sell to a competitor or a roll-up
            </p>
          </div>

          <figure className="edu-visual">
            <svg viewBox="0 0 640 120" role="img" aria-label="Today: founder owns 100 percent. The sale. After: the ESOP trust holds the shares for 64 employees.">
              <line x1="40" y1="40" x2="600" y2="40" stroke="#2e7d52" strokeWidth="2" />
              <circle cx="60" cy="40" r="11" fill="#0f5132" />
              <circle cx="320" cy="40" r="11" fill="#2e7d52" />
              <circle cx="580" cy="40" r="11" fill="#0f5132" />
              <text x="10" y="78" fontSize="13.5" fill="#14201a">
                Today: founder owns 100%
              </text>
              <text x="320" y="78" fontSize="13.5" fontWeight="700" fill="#14201a" textAnchor="middle">
                The sale
              </text>
              <text x="620" y="70" fontSize="13.5" fill="#14201a" textAnchor="end">
                After: the ESOP trust holds the shares
              </text>
              <text x="620" y="90" fontSize="13.5" fill="#14201a" textAnchor="end">
                for 64 employees
              </text>
            </svg>
            <figcaption>
              Today: founder owns 100% &rarr; The sale &rarr; After: the ESOP trust holds the shares
              for 64 employees.
            </figcaption>
          </figure>

          <div className="edu-body">
            <p>
              When a lesson talks about valuation, financing, taxes, or what employees receive, it
              runs the numbers on Meridian &mdash; so you can watch one sale go through from first
              question to final allocation, instead of meeting a new example every page.
            </p>
          </div>
        </div>
      </section>

      {/* Block 8 — Can you already answer these? */}
      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <p className="ink-kicker">Check yourself</p>
          <h2>Can you already answer these?</h2>
          <p className="ink-section-lede">
            If you can, skip ahead with a clear conscience. If you can&rsquo;t, the journey was
            built for you &mdash; each answer names the lesson that teaches it.
          </p>

          <div className="edu-check-list">
            <div className="edu-check-item">
              <p className="edu-check-q">
                1. Who pays for the shares in an ESOP &mdash; the employees, or someone else?
              </p>
              <p className="edu-check-a">
                <strong>Short answer:</strong> The company does, out of its own earnings over time.
                Employees pay nothing. Taught properly in{" "}
                <Link
                  href="/education/what-is-an-esop"
                  style={{ color: "var(--ink-accent-deep)", fontWeight: 600 }}
                >
                  What is an ESOP?
                </Link>
              </p>
            </div>
            <div className="edu-check-item">
              <p className="edu-check-q">
                2. After an owner sells to an ESOP, who runs the company day to day?
              </p>
              <p className="edu-check-a">
                <strong>Short answer:</strong> The board and management, as before. The ESOP&rsquo;s
                trustee votes the plan&rsquo;s shares and has fiduciary duties, but employees do
                not take over running the business. Taught properly in{" "}
                <Link
                  href="/education/what-an-esop-is-not"
                  style={{ color: "var(--ink-accent-deep)", fontWeight: 600 }}
                >
                  What an ESOP is not
                </Link>{" "}
                &mdash; and in depth in Level 2&rsquo;s governance lesson, in preparation.
              </p>
            </div>
            <div className="edu-check-item">
              <p className="edu-check-q">3. Is a sale to an ESOP tax-free for the seller?</p>
              <p className="edu-check-a">
                <strong>Short answer:</strong> No. A qualifying seller may <em>defer</em>{" "}
                capital-gains tax under §1042 by reinvesting in qualified replacement property.
                Deferral is not exemption, and state treatment varies &mdash; check your state.
                Taught properly in Level 2&rsquo;s taxes lesson, in preparation.
              </p>
            </div>
          </div>

          <figure className="edu-visual">
            <svg viewBox="0 0 640 110" role="img" aria-label="Three questions, each with its short answer in place">
              <rect x="20" y="15" width="180" height="80" rx="14" fill="none" stroke="#2e7d52" strokeWidth="2" />
              <rect x="230" y="15" width="180" height="80" rx="14" fill="none" stroke="#2e7d52" strokeWidth="2" />
              <rect x="440" y="15" width="180" height="80" rx="14" fill="none" stroke="#2e7d52" strokeWidth="2" />
              <text x="52" y="68" fontSize="26" fontWeight="700" fill="#0f5132">1</text>
              <text x="262" y="68" fontSize="26" fontWeight="700" fill="#0f5132">2</text>
              <text x="472" y="68" fontSize="26" fontWeight="700" fill="#0f5132">3</text>
              <text x="140" y="68" fontSize="24" fontWeight="700" fill="#2e7d52">✓</text>
              <text x="350" y="68" fontSize="24" fontWeight="700" fill="#2e7d52">✓</text>
              <text x="560" y="68" fontSize="24" fontWeight="700" fill="#2e7d52">✓</text>
            </svg>
            <figcaption>
              If you can answer these, skip ahead. If you can&rsquo;t, each answer names the lesson
              that teaches it.
            </figcaption>
          </figure>

          <div className="edu-body">
            <p>
              <strong>Scored yourself honestly?</strong> Then you already know your starting point
              on the map above.
            </p>
          </div>
        </div>
      </section>

      {/* Block 9 — The single next step + honesty paragraph */}
      <section className="edu-next">
        <div className="ink-wrap">
          <p className="ink-kicker">The next step</p>
          <h2>Start where the journey starts</h2>
          <Link href="/education/start-here" className="edu-next-link">
            Begin with Start Here &mdash; about five minutes →
          </Link>
          <p>
            <em>About this section.</em> ESOP Education is published by Forhemit PBC, a San
            Francisco company founded in 2026. We are new, and we say so. Forhemit coordinates 100%
            ESOP transitions for founder-led businesses; we do not value companies, lend, do due
            diligence, or give legal advice &mdash; independent appraisers, trustees, lenders, and
            counsel do those jobs, and these lessons say so wherever it matters. Everything here is
            free, and nothing is hidden behind a signup.
          </p>
        </div>
      </section>

      {/* Block 10 — Sources, what this page does not claim, disclaimer */}
      <section className="edu-sources">
        <div className="ink-wrap">
          <h2>Sources for this page</h2>
          <ul>
            <li>Internal Revenue Code §4975(e)(7) &mdash; the legal definition of an ESOP.</li>
            <li>
              National Center for Employee Ownership (NCEO), <em>An Introduction to ESOPs</em> and
              &ldquo;How an Employee Stock Ownership Plan (ESOP) Works&rdquo; &mdash; nceo.org.
            </li>
            <li>
              U.S. Securities and Exchange Commission, Investor.gov, &ldquo;Employee Stock Ownership
              Plans (ESOPs)&rdquo;.
            </li>
            <li>
              Internal Revenue Code §1042 &mdash; the capital-gains deferral referred to above.
            </li>
          </ul>

          <h3 className="edu-h3">What this page does not claim</h3>
          <p>
            This page carries no market statistics and no claim that ESOP companies outperform
            other companies. Where this section uses numbers, they are Meridian&rsquo;s &mdash; a
            fictional company&rsquo;s &mdash; or they are cited to a primary source on the page
            that uses them.
          </p>

          <p>
            <em>
              ESOP Education is general educational information. It is not tax, legal, or financial
              advice, and it is not an offer of services. ESOP transactions are regulated and
              fact-specific &mdash; consult your own CPA, attorney, and advisors about your
              situation.
            </em>
          </p>
        </div>
      </section>
    </div>
  );
}
