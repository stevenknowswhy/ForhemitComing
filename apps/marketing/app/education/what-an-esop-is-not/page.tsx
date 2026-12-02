import type { Metadata } from "next";
import Link from "next/link";
import "../../home/styles/home-ink.css";
import "../education.css";

export const metadata: Metadata = {
  title: "What an ESOP Is Not",
  alternates: { canonical: "/education/what-an-esop-is-not" },
  description:
    "An ESOP is a company-funded retirement plan that buys the owner\u2019s shares at fair market value and holds them in trust for employees. What an ESOP is: company-funded, board-governed, bought at independently appraised value, able to sit alongside a 401(k), with a conditional tax deferral for some sellers.",
  openGraph: {
    title: "What an ESOP Is Not",
    description:
      "An ESOP is a company-funded retirement plan that buys the owner\u2019s shares at fair market value and holds them in trust for employees. What an ESOP is: company-funded, board-governed, bought at independently appraised value, able to sit alongside a 401(k), with a conditional tax deferral for some sellers.",
    url: "/education/what-an-esop-is-not",
    type: "article",
  },
};

export default function WhatAnEsopIsNotPage() {
  return (
    <div className="home-ink edu">
      {/* ── Hero ── */}
      <section className="ink-page-hero">
        <div className="ink-wrap">
          <p className="ink-kicker">ESOP Education · Lesson 1.2</p>
          <h1>Eight things an ESOP is not — and what each one actually is</h1>
          <p className="ink-section-lede">
            You already know the definition from Lesson 1.1: &ldquo;An ESOP is
            a retirement plan that buys company stock and holds it in a trust,
            so employees build an ownership stake over time without paying for
            it.&rdquo; This lesson clears away the eight things it is most
            often confused with — because each confusion, left standing, leads
            to a wrong decision. Every correction below names the misconception
            once, explains where it comes from, and replaces it with how the
            thing actually works.
          </p>
          <div className="edu-strip">
            <div className="edu-strip-col">
              <h3>An ESOP Is</h3>
              <ul>
                <li>
                  a company-funded retirement plan that buys the
                  owner&rsquo;s shares at fair market value and holds them in
                  trust for employees.
                </li>
              </ul>
            </div>
            <div className="edu-strip-col edu-strip-not">
              <h3>An ESOP Is Not</h3>
              <ul>
                <li>
                  a co-op, a buyout employees pay for, a giveaway, or a
                  tax-free sale. Each of those, corrected in order, below.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 1. Board governs, shares in a trust ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <div className="edu-body">
            <h2 className="edu-h3">
              1. The company is governed by a board, and the shares sit in a
              trust
            </h2>
            <p>
              A worker cooperative is the business itself: its worker-members
              own it directly, each member holds one vote, and major decisions
              are made democratically. An ESOP works differently. The legal
              owner of the shares is a trust. A trustee — a fiduciary, meaning
              someone legally required to act in the participants&rsquo;
              interests — votes those shares, and the company is run by its
              board of directors and management, like any other company.
              Employees hold retirement <em>accounts</em> that track the value
              of the shares; they do not hold the shares themselves, and they
              do not vote them on ordinary matters.
            </p>
            <p>
              <em>One misconception to watch for:</em> that &ldquo;ESOP&rdquo;
              is just the American word for a co-op. It spreads because both
              are called &ldquo;employee ownership&rdquo; — a family name, not
              a structure. The structures differ in voting, in who holds the
              shares, in tax law (co-operatives are taxed under Subchapter T
              of the Internal Revenue Code; an ESOP is defined in a different
              section entirely, §4975(e)(7)), and in how a buyout gets
              financed.
            </p>
            <p>
              So: same family, different machine. If democratic,
              one-member-one-vote control is the thing you want most, a co-op
              may genuinely be the better fit — we say so plainly in the full
              comparison.
            </p>
            <p>
              → <em>Go deeper:</em>{" "}
              <Link href="/education/esop-vs-coops">
                ESOP vs Co-ops
              </Link>{" "}
              — the side-by-side lesson, including financing.
            </p>
            <p>
              <em>A note on words:</em> this lesson writes &ldquo;co-op /
              worker cooperative&rdquo; in full for the ownership form.
              Elsewhere on forhemit.com, &ldquo;COOP&rdquo; names
              Forhemit&rsquo;s continuity framework — not a cooperative.
            </p>
          </div>
          <figure className="edu-visual">
            <svg viewBox="0 0 720 190" role="img" aria-label="Comparison diagram: worker co-op members own the business directly with one member, one vote; in an ESOP a trust holds the shares, the trustee votes, the board governs, and employees hold accounts">
              <rect x="10" y="20" width="330" height="150" rx="12" fill="none" stroke="#14201a" strokeWidth="1.5" />
              <text x="30" y="52" fontSize="16" fontWeight="700" fill="#14201a">Worker co-op</text>
              <text x="30" y="84" fontSize="14" fill="#14201a">Members → own the business directly</text>
              <text x="30" y="112" fontSize="14" fill="#14201a">One member, one vote</text>
              <text x="30" y="140" fontSize="14" fill="#14201a">Major decisions made democratically</text>
              <rect x="380" y="20" width="330" height="150" rx="12" fill="none" stroke="#2e7d52" strokeWidth="1.5" />
              <text x="400" y="52" fontSize="16" fontWeight="700" fill="#14201a">ESOP</text>
              <text x="400" y="84" fontSize="14" fill="#14201a">Trust → holds the shares</text>
              <text x="400" y="112" fontSize="14" fill="#14201a">Trustee votes, board governs</text>
              <text x="400" y="140" fontSize="14" fill="#14201a">Employees hold accounts</text>
            </svg>
            <figcaption>
              Two structures in one family: direct member ownership on the
              left, trust-held shares on the right.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── 2. Employees pay nothing ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <div className="edu-body">
            <h2 className="edu-h3">2. Employees pay nothing for their shares</h2>
            <p>
              The company funds the ESOP. In a leveraged ESOP — where the plan
              borrows money to buy the shares — the ESOP trust takes a loan,
              buys the owner&rsquo;s shares, and the company makes
              contributions to the plan over time that service that debt. As
              the loan is repaid, shares are released and allocated to
              employees&rsquo; accounts, typically in proportion to pay. At no
              point does an employee write a cheque, take a pay cut to buy in,
              or borrow personally.
            </p>
            <p>
              <em>One misconception to watch for:</em> that employees have to
              buy the company. It comes from two real things that are not
              this: worker co-ops, where joining members often buy a modest
              membership share, and management buyouts, where managers put in
              their own money. An ESOP is neither.
            </p>
          </div>
          <div className="edu-callout">
            <span className="edu-badge">Meridian, as an example</span>
            <p>
              Meridian Fabrication (a fictional company we use throughout
              these lessons — $18M in revenue, $3.6M in earnings before
              interest, tax, depreciation and amortisation (EBITDA), 64
              employees, founder aged 62) sells to an ESOP. None of
              Meridian&rsquo;s 64 employees pays anything, on day one or
              later. The purchase is financed by the transaction itself and
              repaid from the company&rsquo;s future earnings, through the
              plan.
            </p>
          </div>
          <figure className="edu-visual">
            <svg viewBox="0 0 720 210" role="img" aria-label="Money-flow diagram: lender and seller note fund the ESOP trust, which pays the founder; company contributions repay the debt and shares are released to employee accounts. A crossed-out arrow from employee pay to the trust is captioned: this arrow does not exist">
              <rect x="10" y="30" width="170" height="56" rx="10" fill="none" stroke="#14201a" strokeWidth="1.5" />
              <text x="30" y="56" fontSize="14" fontWeight="700" fill="#14201a">Lender /</text>
              <text x="30" y="76" fontSize="14" fontWeight="700" fill="#14201a">Seller note</text>
              <line x1="180" y1="58" x2="255" y2="58" stroke="#2e7d52" strokeWidth="2" />
              <polygon points="255,58 243,52 243,64" fill="#2e7d52" />
              <rect x="260" y="30" width="170" height="56" rx="10" fill="none" stroke="#2e7d52" strokeWidth="1.5" />
              <text x="300" y="64" fontSize="14" fontWeight="700" fill="#14201a">ESOP trust</text>
              <line x1="430" y1="58" x2="505" y2="58" stroke="#2e7d52" strokeWidth="2" />
              <polygon points="505,58 493,52 493,64" fill="#2e7d52" />
              <rect x="510" y="30" width="180" height="56" rx="10" fill="none" stroke="#14201a" strokeWidth="1.5" />
              <text x="545" y="64" fontSize="14" fontWeight="700" fill="#14201a">Founder (payment)</text>
              <text x="10" y="126" fontSize="14" fill="#14201a">Company contributions → ESOP trust → debt repaid → shares released to employee accounts</text>
              <line x1="10" y1="168" x2="180" y2="168" stroke="rgba(20,32,26,0.4)" strokeWidth="2" strokeDasharray="5 5" />
              <line x1="30" y1="156" x2="60" y2="180" stroke="rgba(20,32,26,0.55)" strokeWidth="2.5" />
              <line x1="60" y1="156" x2="30" y2="180" stroke="rgba(20,32,26,0.55)" strokeWidth="2.5" />
              <text x="195" y="174" fontSize="14" fill="rgba(20,32,26,0.6)">Employee pay → the trust: this arrow does not exist.</text>
            </svg>
            <figcaption>
              The transaction finances itself; no arrow runs from employee pay
              to the trust.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── 3. Fair market value ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <div className="edu-body">
            <h2 className="edu-h3">3. The seller is paid fair market value</h2>
            <p>
              An ESOP transaction has a price, and the price is set by a
              regulated process. By law (the Employee Retirement Income
              Security Act of 1974 — ERISA), the plan may pay no more than
              &ldquo;adequate consideration,&rdquo; which for a private
              company means fair market value, determined in good faith by the
              trustee. In practice the trustee hires an independent appraiser
              — independent meaning the appraiser does not work for the seller
              — and negotiates the price on the employees&rsquo; behalf. The
              seller is paid that fair market value: typically a portion in
              cash at closing and the rest as a seller note, a loan from the
              seller to the company that is repaid with interest over time.
              (Our published model typically shows 30&ndash;40% cash at close
              and 60&ndash;70% as a seller note; that is a model, not a
              guarantee — your mix depends on financing.)
            </p>
            <p>
              <em>One misconception to watch for:</em> that selling to an ESOP
              means giving the company away, or accepting a charity price. It
              survives because &ldquo;sell to your employees&rdquo;{" "}
              <em>sounds</em> like a gift. It is a sale — to a buyer (the
              trust) that is legally barred from overpaying, and equally, that
              pays the independently appraised value rather than a discounted
              one. One honest limit: fair market value is what a financial
              buyer would pay. A strategic buyer — a competitor who wants your
              customers badly enough — can sometimes pay more than fair market
              value. An ESOP cannot match that premium, and we will not
              pretend otherwise.
            </p>
          </div>
          <div className="edu-callout">
            <span className="edu-badge">Meridian, again</span>
            <p>
              Meridian&rsquo;s founder does not set Meridian&rsquo;s price,
              and neither do the employees. An independent appraiser values
              the business, the trustee tests that valuation and negotiates,
              and the founder is paid the resulting fair market value — part
              at closing, part over time through the seller note, with
              interest.
            </p>
          </div>
          <figure className="edu-visual">
            <svg viewBox="0 0 720 150" role="img" aria-label="Three-step timeline: independent appraisal, trustee negotiation, payment as cash at close plus a seller note">
              <rect x="10" y="35" width="200" height="64" rx="10" fill="none" stroke="#2e7d52" strokeWidth="1.5" />
              <text x="30" y="72" fontSize="14" fontWeight="700" fill="#14201a">1 · Independent appraisal</text>
              <line x1="210" y1="67" x2="265" y2="67" stroke="#2e7d52" strokeWidth="2" />
              <polygon points="265,67 253,61 253,73" fill="#2e7d52" />
              <rect x="270" y="35" width="200" height="64" rx="10" fill="none" stroke="#2e7d52" strokeWidth="1.5" />
              <text x="290" y="72" fontSize="14" fontWeight="700" fill="#14201a">2 · Trustee negotiation</text>
              <line x1="470" y1="67" x2="525" y2="67" stroke="#2e7d52" strokeWidth="2" />
              <polygon points="525,67 513,61 513,73" fill="#2e7d52" />
              <rect x="530" y="35" width="180" height="64" rx="10" fill="none" stroke="#14201a" strokeWidth="1.5" />
              <text x="550" y="64" fontSize="14" fontWeight="700" fill="#14201a">3 · Payment</text>
              <text x="550" y="86" fontSize="13" fill="#14201a">Cash at close + seller note</text>
            </svg>
            <figcaption>
              The seller proposes. The trustee, advised independently, decides
              what the plan can pay.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── 4. 401(k) stays ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <div className="edu-body">
            <h2 className="edu-h3">
              4. Your 401(k) can stay exactly where it is
            </h2>
            <p>
              A 401(k) and an ESOP are cousins, not twins. Both are qualified
              retirement plans — &ldquo;qualified&rdquo; meaning they meet
              Internal Revenue Code rules and get tax-deferred treatment. The
              difference is who puts money in, and what it buys. A 401(k) is
              funded mainly by the employee&rsquo;s own salary deferrals —
              money the employee chooses to set aside from each pay cheque —
              invested in a menu of funds the employee picks. An ESOP is
              funded by the company and invests primarily in one thing: the
              company&rsquo;s own stock. That is its legal definition, in
              §4975(e)(7) of the Code.
            </p>
            <p>
              <em>One misconception to watch for:</em> that adopting an ESOP
              replaces the 401(k). It does not, automatically or by law. An
              ESOP company can keep both plans running side by side — the
              401(k) for diversified, employee-directed saving, the ESOP as an
              additional, company-funded benefit on top. Whether a particular
              company adjusts its 401(k) match while an ESOP is being paid
              for is a design choice for that company, not a rule of ESOPs.
            </p>
          </div>
          <div className="edu-table-wrap">
            <table className="edu-table">
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">401(k)</th>
                  <th scope="col">ESOP</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Who funds it</th>
                  <td>Mainly the employee&rsquo;s own salary deferrals</td>
                  <td>The company</td>
                </tr>
                <tr>
                  <th scope="row">What it holds</th>
                  <td>A menu of funds the employee picks</td>
                  <td>Primarily the company&rsquo;s own stock</td>
                </tr>
                <tr>
                  <th scope="row">Who chooses the investments</th>
                  <td>The employee</td>
                  <td>
                    The plan — designed to invest primarily in employer
                    securities
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 5. Board still runs the company ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <div className="edu-body">
            <h2 className="edu-h3">
              5. The board still runs the company after the sale
            </h2>
            <p>
              Ownership and day-to-day control are separated in an ESOP, by
              design. The board of directors continues to govern, management
              continues to manage, and in a private company the trustee votes
              the ESOP&rsquo;s shares on routine matters — including the
              election of the board. Employees direct how the shares in their
              own accounts are voted only on a short list of major events set
              out in the Code (§409(e)): a merger, a sale of substantially all
              of the company&rsquo;s assets, a recapitalisation, or a
              liquidation. Selling owners commonly remain as executives or
              directors after the sale, for as long as they and the board
              agree.
            </p>
            <p>
              <em>One misconception to watch for:</em> that the owner loses
              control on day one. It borrows its force from ordinary sales,
              where control really does pass to the buyer at closing. In an
              ESOP, what passes at closing is{" "}
              <em>ownership of the shares</em> — to a trust whose voting is
              deliberately narrow — while governance continues. The honest
              limit, stated plainly: after a 100% sale the trustee is the
              shareholder, and a seller&rsquo;s continuing role is a matter of
              agreement made during the transaction, not a right that survives
              automatically. That is a negotiation, and it belongs in the
              open, early.
            </p>
          </div>
          <div className="edu-callout">
            <span className="edu-badge">Meridian, a third time</span>
            <p>
              Meridian&rsquo;s founder, at 62, sells 100% to the ESOP and
              stays on as a director under the transaction agreement, while
              Meridian&rsquo;s existing management team runs the plant. The 64
              employees receive account statements — not board seats, and not
              a vote on next quarter&rsquo;s hiring plan.
            </p>
          </div>
          <figure className="edu-visual">
            <svg viewBox="0 0 720 200" role="img" aria-label="Governance diagram: the board appoints the trustee and management; the trustee votes plan shares on routine matters; employees direct votes only on the four major events">
              <rect x="260" y="15" width="200" height="52" rx="10" fill="none" stroke="#14201a" strokeWidth="1.5" />
              <text x="322" y="47" fontSize="15" fontWeight="700" fill="#14201a">Board of directors</text>
              <line x1="310" y1="67" x2="180" y2="105" stroke="#2e7d52" strokeWidth="2" />
              <line x1="410" y1="67" x2="520" y2="105" stroke="#2e7d52" strokeWidth="2" />
              <rect x="60" y="108" width="240" height="52" rx="10" fill="none" stroke="#2e7d52" strokeWidth="1.5" />
              <text x="80" y="130" fontSize="14" fontWeight="700" fill="#14201a">Trustee</text>
              <text x="80" y="150" fontSize="13" fill="#14201a">Votes plan shares (routine matters)</text>
              <rect x="420" y="108" width="240" height="52" rx="10" fill="none" stroke="#14201a" strokeWidth="1.5" />
              <text x="440" y="130" fontSize="14" fontWeight="700" fill="#14201a">Employees</text>
              <text x="440" y="150" fontSize="13" fill="#14201a">Direct votes only on major events</text>
              <text x="60" y="188" fontSize="13" fill="rgba(20,32,26,0.65)">Major events (§409(e)): merger · sale of substantially all assets · recapitalisation · liquidation</text>
            </svg>
            <figcaption>
              The board appoints the trustee and management; employee-directed
              voting is limited to the four major events listed in the Code.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── Mid-lesson Is / Is Not table ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <h2 className="edu-h3">Mid-lesson Is / Is Not table</h2>
          <div className="edu-table-wrap">
            <table className="edu-table">
              <thead>
                <tr>
                  <th scope="col">An ESOP is…</th>
                  <th scope="col">An ESOP is not…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    A retirement-plan trust holding company stock for employees
                  </td>
                  <td>
                    A co-op whose members own and vote the business directly
                  </td>
                </tr>
                <tr>
                  <td>Funded entirely by the company</td>
                  <td>A buyout employees pay for</td>
                </tr>
                <tr>
                  <td>
                    A purchase at independently appraised fair market value
                  </td>
                  <td>A giveaway, or a discounted favour to employees</td>
                </tr>
                <tr>
                  <td>
                    A company-funded plan invested primarily in employer
                    stock, which can sit alongside a 401(k)
                  </td>
                  <td>A 401(k), or a replacement for one</td>
                </tr>
                <tr>
                  <td>
                    A change of share ownership, with board governance
                    continuing
                  </td>
                  <td>An automatic loss of control on day one</td>
                </tr>
                <tr>
                  <td>
                    A sale with a conditional tax <em>deferral</em> for some
                    sellers (next section)
                  </td>
                  <td>A tax-free sale</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 6. Tax deferred, not waived ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <div className="edu-body">
            <h2 className="edu-h3">
              6. The tax is deferred for some sellers — it is not waived for
              anyone
            </h2>
            <p>
              Here is the accurate version, with its conditions attached.
              Under §1042 of the Internal Revenue Code, a seller who sells
              stock in a <strong>C corporation</strong> — one specific
              corporate tax form — to an ESOP, where the ESOP owns{" "}
              <strong>at least 30%</strong> of the company after the sale, who
              has <strong>held the shares at least three years</strong>, and
              who{" "}
              <strong>
                reinvests the proceeds in qualified replacement property
              </strong>{" "}
              (securities of U.S. operating companies, bought within a window
              running from 3 months before to 12 months after the sale), may
              elect to <em>defer</em> the capital-gains tax on that sale.
              Deferred means postponed: the untaxed gain reduces the
              seller&rsquo;s tax basis in the replacement property, so the tax
              is recognised later, when that property is sold. State treatment
              of a §1042 election varies by state — check yours with your own
              tax adviser.
            </p>
            <p>
              <em>One misconception to watch for:</em> that an ESOP sale is
              &ldquo;tax-free.&rdquo; You will meet that phrase in marketing —
              including, historically, in ESOP marketing generally. It takes a
              real deferral, available to some sellers who meet every
              condition, and inflates it into an exemption available to
              everyone. Sellers of S-corporation stock do not get §1042 at all
              (the S-corporation ESOP advantage is a different one, on the
              company side, covered in Lesson 2.3). A seller who does not
              reinvest, or who held the shares too briefly, is taxed in the
              ordinary way.
            </p>
          </div>
          <figure className="edu-visual">
            <svg viewBox="0 0 720 150" role="img" aria-label="Deferral timeline: sale today, tax postponed, replacement property sold later, tax recognised">
              <line x1="20" y1="70" x2="690" y2="70" stroke="#2e7d52" strokeWidth="2" />
              <circle cx="70" cy="70" r="7" fill="#2e7d52" />
              <text x="30" y="45" fontSize="14" fontWeight="700" fill="#14201a">Sale today</text>
              <circle cx="300" cy="70" r="7" fill="#2e7d52" />
              <text x="245" y="45" fontSize="14" fontWeight="700" fill="#14201a">Tax postponed</text>
              <circle cx="520" cy="70" r="7" fill="#2e7d52" />
              <text x="420" y="45" fontSize="14" fontWeight="700" fill="#14201a">Replacement property sold later</text>
              <circle cx="665" cy="70" r="7" fill="#14201a" />
              <text x="575" y="105" fontSize="14" fontWeight="700" fill="#14201a">Tax recognised</text>
            </svg>
            <figcaption>
              Deferral, pictured: the arrow moves the tax. It does not delete
              it.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── 7. Strong enough ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <div className="edu-body">
            <h2 className="edu-h3">
              7. A company has to be strong enough to be bought this way
            </h2>
            <p>
              Follow the money in Section 2 and this correction makes itself.
              A leveraged ESOP borrows a large sum to pay the seller, and that
              debt is repaid out of the company&rsquo;s future earnings. A
              lender will only lend against earnings it believes will
              continue; a trustee will only pay a fair market value the
              company&rsquo;s cash flow can support; the plan&rsquo;s annual
              valuation will expose, every year, whether the value is holding.
              A business in distress cannot pass those three tests, which is
              why ESOPs are used as a succession plan by viable, profitable
              companies — and why our own screen for the Managed route
              requires a profitable company with $3M+ in revenue and 20+
              verifiable U.S. employees.
            </p>
            <p>
              <em>One misconception to watch for:</em> that ESOPs are a rescue
              device for failing companies — a way to offload a dying business
              onto its workforce. It inverts the mechanics: the
              workforce&rsquo;s retirement plan is the buyer, fiduciaries and
              lenders stand between it and a bad deal precisely so that cannot
              happen, and a company without the earnings to service the
              purchase debt simply does not get one.
            </p>
          </div>
          <figure className="edu-visual">
            <svg viewBox="0 0 720 150" role="img" aria-label="Three-gate diagram: lender underwrites the cash flow, trustee tests the price, annual valuation re-tests the value">
              <rect x="10" y="35" width="210" height="64" rx="10" fill="none" stroke="#2e7d52" strokeWidth="1.5" />
              <text x="28" y="64" fontSize="14" fontWeight="700" fill="#14201a">Gate 1 · Lender</text>
              <text x="28" y="86" fontSize="13" fill="#14201a">Underwrites the cash flow</text>
              <line x1="220" y1="67" x2="255" y2="67" stroke="#2e7d52" strokeWidth="2" />
              <polygon points="255,67 243,61 243,73" fill="#2e7d52" />
              <rect x="260" y="35" width="210" height="64" rx="10" fill="none" stroke="#2e7d52" strokeWidth="1.5" />
              <text x="278" y="64" fontSize="14" fontWeight="700" fill="#14201a">Gate 2 · Trustee</text>
              <text x="278" y="86" fontSize="13" fill="#14201a">Tests the price</text>
              <line x1="470" y1="67" x2="505" y2="67" stroke="#2e7d52" strokeWidth="2" />
              <polygon points="505,67 493,61 493,73" fill="#2e7d52" />
              <rect x="510" y="35" width="200" height="64" rx="10" fill="none" stroke="#14201a" strokeWidth="1.5" />
              <text x="528" y="64" fontSize="14" fontWeight="700" fill="#14201a">Gate 3 · Annual valuation</text>
              <text x="528" y="86" fontSize="13" fill="#14201a">Re-tests the value</text>
            </svg>
            <figcaption>
              Three independent checks a distressed company does not pass.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── 8. Not an option plan, not profit-sharing ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <div className="edu-body">
            <h2 className="edu-h3">
              8. It is not an option plan, and it is not profit-sharing with a
              new name
            </h2>
            <p>
              Two near neighbours, cleared away together. A{" "}
              <strong>stock-option plan</strong> gives individual employees a
              right to buy shares in the future at a price fixed today. No
              trust is created, no owner&rsquo;s shares are bought, and
              nothing is a retirement plan. A{" "}
              <strong>profit-sharing plan</strong> is a genuine retirement plan
              — but the employer&rsquo;s contributions go into accounts
              invested across a range of assets, and the plan cannot borrow to
              buy the owner out. An ESOP is defined, in §4975(e)(7), as a
              qualified plan{" "}
              <em>designed to invest primarily in employer securities</em> —
              and it is the structure the Code permits to take an exempt loan
              to acquire those securities (§4975(d)(3)). That
              borrowing-to-buy-the-company power is the thing neither neighbour
              has, and it is what makes an ESOP a succession tool rather than
              a bonus scheme.
            </p>
            <p>
              <em>One misconception to watch for:</em> that these are three
              labels for &ldquo;giving staff some shares.&rdquo; They differ
              in the only place that matters for a selling owner: whether the
              structure can actually purchase your shares, at fair market
              value, with financed money, and hold them in a regulated
              retirement trust. Only one of the three can.
            </p>
          </div>
          <div className="edu-table-wrap">
            <table className="edu-table">
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">Buys the owner&rsquo;s shares?</th>
                  <th scope="col">Borrows to do it?</th>
                  <th scope="col">Retirement plan?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Stock-option plan</th>
                  <td>No</td>
                  <td>No</td>
                  <td>No</td>
                </tr>
                <tr>
                  <th scope="row">Profit-sharing plan</th>
                  <td>No</td>
                  <td>No</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <th scope="row">ESOP</th>
                  <td>
                    <strong>Yes</strong>
                  </td>
                  <td>
                    <strong>Yes</strong>
                  </td>
                  <td>
                    <strong>Yes</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Check yourself ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <h2 className="edu-h3">Check yourself</h2>
          <div className="edu-check-list">
            <div className="edu-check-item">
              <p className="edu-check-q">
                1. Meridian&rsquo;s employees are told the company is becoming
                an ESOP. One of them asks what she needs to pay. The correct
                answer is…
              </p>
              <p className="edu-check-a">
                <em>
                  Nothing. The company funds the plan; the purchase is
                  financed by the transaction and repaid from company
                  earnings. Employees never pay for ESOP shares.
                </em>
              </p>
            </div>
            <div className="edu-check-item">
              <p className="edu-check-q">
                2. A broker tells you an ESOP sale is &ldquo;tax-free.&rdquo;
                Name two conditions the real benefit depends on.
              </p>
              <p className="edu-check-a">
                <em>
                  Any two of: the company is a C corporation; the ESOP owns at
                  least 30% after the sale; the seller held the shares at
                  least 3 years; the proceeds are reinvested in qualified
                  replacement property within the statutory window. And the
                  benefit is deferral — the tax is postponed, not waived.
                </em>
              </p>
            </div>
            <div className="edu-check-item">
              <p className="edu-check-q">
                3. After a 100% ESOP sale, who elects the board — the
                employees, voting their accounts?
              </p>
              <p className="edu-check-a">
                <em>
                  No. The trustee votes the plan&rsquo;s shares on routine
                  matters, including board elections. Employees direct voting
                  on their allocated shares only for major events such as a
                  merger or a sale of substantially all assets.
                </em>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Next step ── */}
      <section className="edu-next">
        <div className="ink-wrap">
          <h2>Next step</h2>
          <p>
            You have cleared away what an ESOP is not. The natural next
            question is whether <em>your</em> company could do one at all.
          </p>
          <Link className="edu-next-link" href="/education/is-my-company-ready">
            1.4 Is My Company Ready? →
          </Link>
          <p>
            Previous lesson:{" "}
            <Link href="/education/what-is-an-esop">
              1.1 What is an ESOP?
            </Link>{" "}
            · Terms in bold are in the{" "}
            <Link href="/education/glossary">Glossary</Link>.
          </p>
        </div>
      </section>

      {/* ── Sources ── */}
      <section className="edu-sources">
        <div className="ink-wrap">
          <h2>Sources</h2>
          <ul>
            <li>
              Internal Revenue Code §4975(e)(7) — ESOP definition
              (&ldquo;designed to invest primarily in qualifying employer
              securities&rdquo;).
            </li>
            <li>
              Internal Revenue Code §4975(d)(3) — leveraged ESOP exempt loan.
            </li>
            <li>
              Internal Revenue Code §1042 and Treas. Reg. §1.1042-1T —
              capital-gains deferral: conditions, ≥30%, ≥3-year holding,
              qualified replacement property and its window; gain recognised
              to the extent proceeds exceed QRP cost (deferral, not
              exclusion).
            </li>
            <li>
              Internal Revenue Code §409(e) — pass-through voting;
              private-company limitation to major corporate matters.
            </li>
            <li>
              Internal Revenue Code §§1381–1388 (Subchapter T) — co-operative
              taxation, by contrast.
            </li>
            <li>
              ERISA §3(18)(B) and §408(e) — &ldquo;adequate
              consideration&rdquo; (fair market value determined in good faith
              by the trustee) as the condition of the ESOP purchase exemption.
            </li>
            <li>
              Lewandowsky, S., Cook, J., Ecker, U.K.H. et al. (2020).{" "}
              <em>The Debunking Handbook 2020.</em> DOI 10.17910/b7.1182 — the
              correction structure used throughout this lesson.
            </li>
            <li>
              National Center for Employee Ownership (NCEO), &ldquo;Common
              ESOP Myths vs. Real Benefits&rdquo; (Corey Rosen) — practitioner
              documentation that these misconceptions circulate; used for
              commonness, not for law.
            </li>
            <li>
              National Center for Employee Ownership in the Carolinas (NCEOC),
              model-comparison and FAQ pages — ESOP / worker co-op / EOT
              distinctions, secondary explainer.
            </li>
          </ul>
          <p>
            <em>
              Disclaimer: This lesson is education only. It is not tax, legal,
              or financial advice, and it does not describe any particular
              company&rsquo;s situation. ESOP transactions are regulated and
              fact-specific — consult your own qualified advisers before
              acting. Forhemit PBC, founded 2026, coordinates ESOP
              transitions; it does not provide valuation, lending, due
              diligence, or legal services — independent appraisers, trustees,
              lenders, and counsel do those.
            </em>
          </p>
        </div>
      </section>
    </div>
  );
}
