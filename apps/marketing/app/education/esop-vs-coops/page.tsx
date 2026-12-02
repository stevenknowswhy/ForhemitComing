import type { Metadata } from "next";
import Link from "next/link";
import "../../home/styles/home-ink.css";
import "../education.css";

export const metadata: Metadata = {
  title: "ESOP vs Other Co-ops: Same Family, Different Machine",
  alternates: { canonical: "/education/esop-vs-coops" },
  description:
    "An ESOP and a worker cooperative both put ownership in employees' hands, and they are not the same thing with different paperwork. This lesson compares them fairly — structure, governance, tax, and financing — including where the co-op wins.",
  openGraph: {
    title: "ESOP vs Other Co-ops: Same Family, Different Machine",
    description:
      "An ESOP and a worker cooperative both put ownership in employees' hands, and they are not the same thing with different paperwork. This lesson compares them fairly — structure, governance, tax, and financing — including where the co-op wins.",
    url: "/education/esop-vs-coops",
    type: "article",
  },
};

/**
 * /education/esop-vs-coops — Lesson 1.6, ESOP vs Co-ops (Phase A live build,
 * 2026-12-02). Copy is the RULED draft verbatim (panel rulings P8/P9/P17/P18
 * applied in the draft): the §1042 co-op concession sits in the tax row of
 * the head-to-head table, and the §1042 state-treatment placeholder sentence
 * is rendered as drafted. The one HELD sentence in the draft does not appear
 * on this page.
 */
export default function EsopVsCoopsPage() {
  return (
    <div className="home-ink edu">
      <section className="ink-page-hero">
        <div className="ink-wrap">
          <p className="ink-kicker">ESOP Education · Lesson 1.6</p>
          <h1>ESOP vs. co-ops: same family, different machine</h1>
          <p className="ink-section-lede">
            An ESOP and a worker cooperative both put ownership in employees&rsquo; hands, and
            they are not the same thing with different paperwork. They differ in who holds the
            shares, who votes, what it costs to join, and — most decisively — how the purchase
            gets financed. This lesson compares them fairly, including where the co-op wins.
          </p>
          <div className="edu-strip">
            <div className="edu-strip-col">
              <h3>This comparison is</h3>
              <ul>
                <li>
                  Two legitimate forms of employee ownership, compared on structure, governance,
                  tax, and financing, with sources.
                </li>
              </ul>
            </div>
            <div className="edu-strip-col edu-strip-not">
              <h3>An ESOP is not</h3>
              <ul>
                <li>
                  A co-op — and a co-op is not an ESOP. They share a value (broad employee
                  ownership), not a structure.
                </li>
                <li>
                  Note for readers who know our site: in this lesson, &ldquo;co-op&rdquo; always
                  means a worker cooperative — the ownership form. &ldquo;COOP&rdquo; elsewhere
                  on forhemit.com names Forhemit&rsquo;s continuity framework, not a
                  cooperative.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <div className="edu-callout">
            <p>
              <strong>Myth:</strong> &ldquo;An ESOP is just a type of co-op.&rdquo;
            </p>
            <p>
              <strong>Reality:</strong> In an ESOP, a trust holds company stock for
              employees&rsquo; retirement accounts and a trustee votes those shares. In a worker
              co-op, worker-members own directly and each member has one vote. Calling one by
              the other&rsquo;s name misleads an owner about voting, financing, and what
              employees actually receive. (Source: NCEO comparison of ESOPs, worker
              cooperatives, and EOTs.)
            </p>
          </div>

          <p className="ink-kicker" style={{ marginTop: 64 }}>
            1 · The family
          </p>
          <h2>The family — four forms people lump together</h2>
          <div className="edu-body">
            <p>
              &ldquo;Co-op&rdquo; gets used for at least four different things. Define them
              before comparing any of them.
            </p>
          </div>
          <div className="edu-table-wrap">
            <table className="edu-table">
              <thead>
                <tr>
                  <th>Form</th>
                  <th>Who owns</th>
                  <th>How you become an owner</th>
                  <th>Legal home</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>ESOP (Employee Stock Ownership Plan)</th>
                  <td>
                    An ESOP trust — a trust set up under the plan — holds company stock for
                    employees&rsquo; individual retirement accounts
                  </td>
                  <td>
                    Automatically, by working: shares are allocated to your account over time,
                    usually based on pay. You pay nothing.
                  </td>
                  <td>
                    Federal law: ERISA (the federal retirement-plan law) and Internal Revenue
                    Code (IRC) §4975(e)(7)
                  </td>
                </tr>
                <tr>
                  <th>Worker co-op (worker cooperative)</th>
                  <td>Worker-members, directly</td>
                  <td>
                    Work through a probationary period, then buy one{" "}
                    <strong>membership share</strong> — a single ownership share that carries one
                    vote. The cost is set by the members and kept modest so ownership stays
                    accessible; one national guide puts it as low as $100 or up to several
                    thousand dollars.
                  </td>
                  <td>
                    State cooperative / LLC law; federal tax under Subchapter T (IRC
                    §§1381–1388)
                  </td>
                </tr>
                <tr>
                  <th>EOT (Employee Ownership Trust)</th>
                  <td>
                    A purpose trust holds shares for employees collectively — no individual
                    accounts
                  </td>
                  <td>
                    By employment. You benefit as an employee, you do not hold an account.
                  </td>
                  <td>
                    State trust law. There is no federal EOT statute in the U.S.
                  </td>
                </tr>
                <tr>
                  <th>Producer / consumer / purchasing co-op</th>
                  <td>
                    Producers, customers, or member businesses —{" "}
                    <strong>not necessarily the employees</strong>
                  </td>
                  <td>Membership in your role as producer, customer, or business</td>
                  <td>
                    State co-op law. Listed here so the word &ldquo;co-op&rdquo; stops doing
                    four jobs at once.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="edu-body">
            <p>
              The rest of this lesson compares the first two — ESOP vs. worker co-op — because
              those are the two an owner actually chooses between when selling to employees. The
              EOT gets its full comparison in Lesson 3.6, ESOP vs. the Alternatives.
            </p>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <p className="ink-kicker">2 · Head-to-head</p>
          <h2>ESOP vs. worker co-op, dimension by dimension</h2>
          <div className="edu-table-wrap">
            <table className="edu-table">
              <thead>
                <tr>
                  <th>Dimension</th>
                  <th>ESOP</th>
                  <th>Worker co-op</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Ownership held as</th>
                  <td>
                    Balances in individual retirement accounts inside a trust. You get a
                    statement; the value moves with the company&rsquo;s annual valuation.
                  </td>
                  <td>
                    A membership share, plus an <strong>internal capital account</strong> (your
                    recorded share of retained earnings) and <strong>patronage</strong>{" "}
                    allocations (your share of surplus, based on work done, not capital invested)
                  </td>
                </tr>
                <tr>
                  <th>Voting / governance</th>
                  <td>
                    The board of directors governs the company. The <strong>trustee</strong> (the
                    fiduciary who runs the trust) votes the ESOP&rsquo;s shares. In a private
                    company, employees direct how the shares in their own accounts are voted only
                    on a short list of major events set out in the Code (§409(e)): a merger, a
                    sale of substantially all of the company&rsquo;s assets, a recapitalisation,
                    or a liquidation. Companies may extend more voting, but the law does not
                    require it.
                  </td>
                  <td>
                    <strong>One member, one vote.</strong> Members elect the board and may vote
                    directly on major decisions. Democratic control is not a feature of the co-op
                    — it is the definition of one.
                  </td>
                </tr>
                <tr>
                  <th>Who pays for the buyout</th>
                  <td>
                    The company, over time, from its earnings — financing the purchase of the
                    seller&rsquo;s shares (all of §3 below).
                  </td>
                  <td>
                    The business, over time, in principle too — but without a standard leveraged
                    structure behind it, which changes what a seller can actually be paid and
                    when (§3).
                  </td>
                </tr>
                <tr>
                  <th>Seller gets</th>
                  <td>
                    <strong>Fair market value (FMV)</strong> — the price an independent appraiser
                    supports and an independent trustee negotiates on the employees&rsquo;
                    behalf. Typically a mix of cash at closing and a seller note (a loan from
                    the seller to the company, repaid over time). The mix Forhemit models is
                    labelled as a model in §3, not promised.
                  </td>
                  <td>
                    A price the members and the company can agree <strong>and can fund</strong>.
                    Because the capital has to be assembled (§3), the funded price and the cash
                    at closing are more often constrained in practice.
                  </td>
                </tr>
                <tr>
                  <th>Employee cost to join</th>
                  <td>
                    <strong>$0.</strong> Shares are allocated as a benefit of employment.
                  </td>
                  <td>
                    The membership share (modest, not zero — see §1), sometimes paid through
                    payroll deduction.
                  </td>
                </tr>
                <tr>
                  <th>Tax engine</th>
                  <td>
                    Two distinct pieces, never blended: (1) <strong>S-corp shield</strong> — the
                    ESOP&rsquo;s share of an S corporation&rsquo;s federal income tax is exempt,
                    so a 100% ESOP-owned S-corp pays no federal income tax on its earnings. (2){" "}
                    <strong>§1042 deferral</strong> — a qualifying C-corp seller can{" "}
                    <em>defer</em> (not erase — never &ldquo;tax-free&rdquo;) capital-gains tax
                    by reinvesting in qualified replacement property. Honest note, in the same
                    breath: §1042 deferral is <strong>not</strong> ESOP-only — a qualifying sale
                    to an eligible worker-owned cooperative can also use it. State treatment of a
                    §1042 election varies by state — check yours with your own tax adviser.
                    Company contributions to repay ESOP debt are tax-deductible, and certain
                    dividends are deductible in defined cases.
                  </td>
                  <td>
                    <strong>Patronage treatment under Subchapter T:</strong> surplus allocated to
                    members in proportion to patronage is deductible at the co-op level and taxed
                    to the member — a real single-level effect when the rules are met. There is
                    no equivalent of the S-corp ESOP shield. §1042 deferral, by contrast, is
                    shared ground — a qualifying sale to an eligible worker-owned cooperative can
                    also use it (see the ESOP column).
                  </td>
                </tr>
                <tr>
                  <th>Regulation &amp; running cost</th>
                  <td>
                    Heavy, and protective: ERISA fiduciary duty (a legal duty to act solely in
                    participants&rsquo; interest), U.S. Department of Labor oversight, an
                    independent trustee, an <strong>annual independent valuation</strong>, and
                    annual plan filings. This costs real money every year. That is the trade-off,
                    stated plainly.
                  </td>
                  <td>
                    Light: state co-op law, the co-op&rsquo;s own bylaws, and patronage
                    accounting. Cheaper and simpler to run, with fewer external checks on the
                    people running it.
                  </td>
                </tr>
                <tr>
                  <th>Best fit</th>
                  <td>
                    A profitable company, roughly 20 or more employees, whose owner needs a
                    financed exit at fair market value and values the tax structure.
                  </td>
                  <td>
                    A small or values-led team — often under 20 people — where democratic control
                    is the point, and the buyout price is small enough to fund from assembled
                    capital.
                  </td>
                </tr>
                <tr>
                  <th>Where it struggles</th>
                  <td>
                    Cost, complexity, the <strong>repurchase obligation</strong> (the
                    company&rsquo;s duty to buy back shares from departing employees — a real
                    future cash liability), and concentration risk: employees&rsquo; retirement
                    savings tied to one company.
                  </td>
                  <td>
                    Raising acquisition capital at scale, lender familiarity, cash at closing for
                    the seller, and running one-member-one-vote governance as headcount grows.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="edu-callout">
            <p>
              <strong>The concession, in the first person:</strong> If democratic control is
              your primary goal, or your company is small and early, a worker co-op may be the
              better answer — even though we build ESOP transitions. We would rather you choose
              the right structure than the one we sell.
            </p>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <p className="ink-kicker">3 · Financing</p>
          <h2>Financing — the deciding difference</h2>
          <div className="edu-body">
            <p>
              Governance is where this comparison starts. Financing is where it is usually
              decided — because a structure only works as an exit if it can actually pay the
              seller.
            </p>
            <p>
              <strong>The claim, precisely:</strong> an ESOP has a well-known, standardised
              financing path that lenders have used for decades. A worker co-op buyout usually
              has to assemble its financing piece by piece. That is a statement about the{" "}
              <em>machinery</em>, not about which form is more worthy.
            </p>
            <h3 className="edu-h3">3a. The ESOP stack — vehicles lenders already know</h3>
          </div>
          <figure className="edu-visual">
            <svg
              viewBox="0 0 640 306"
              role="img"
              aria-label="Diagram of the ESOP financing stack: dedicated senior bank debt, SBA 7(a) loans, subordinated or mezzanine debt, and a seller note, resting on the leveraged ESOP loan under IRC section 4975(d)(3)"
            >
              <rect x="20" y="4" width="600" height="52" rx="10" fill="#e7efe9" />
              <text x="44" y="28" fontSize="15" fontWeight="700" fill="#14201a">
                Dedicated senior bank debt
              </text>
              <text x="44" y="47" fontSize="12.5" fill="#43534a">
                Named ESOP lending desks at commercial banks
              </text>
              <rect x="20" y="64" width="600" height="52" rx="10" fill="#d7e5db" />
              <text x="44" y="88" fontSize="15" fontWeight="700" fill="#14201a">
                SBA 7(a) loans — a shared door
              </text>
              <text x="44" y="107" fontSize="12.5" fill="#43534a">
                Change-of-ownership sales to an ESOP or a cooperative · up to $5 million
              </text>
              <rect x="20" y="124" width="600" height="52" rx="10" fill="#c2d8c9" />
              <text x="44" y="148" fontSize="15" fontWeight="700" fill="#14201a">
                Subordinated / mezzanine debt
              </text>
              <text x="44" y="167" fontSize="12.5" fill="#43534a">
                Between senior debt and equity in repayment order
              </text>
              <rect x="20" y="184" width="600" height="52" rx="10" fill="#a9c8b4" />
              <text x="44" y="208" fontSize="15" fontWeight="700" fill="#14201a">
                Seller note — a standard layer
              </text>
              <text x="44" y="227" fontSize="12.5" fill="#43534a">
                Forhemit calculator model: 30–40% cash at closing, 60–70% seller note
              </text>
              <rect x="20" y="246" width="600" height="56" rx="10" fill="#14201a" />
              <text x="44" y="271" fontSize="15" fontWeight="700" fill="#f2f0e9">
                The leveraged ESOP loan — IRC §4975(d)(3)
              </text>
              <text x="44" y="290" fontSize="12.5" fill="#b9c6bd">
                Exempt loan: shares sit in a suspense account, released as the loan is repaid
              </text>
            </svg>
            <figcaption>The ESOP stack — vehicles lenders already know (§3a).</figcaption>
          </figure>
          <div className="edu-body">
            <ol>
              <li>
                <strong>The leveraged ESOP loan — a creature of statute.</strong> Congress wrote
                this loan into the tax code. Under IRC §4975(d)(3), a loan to an ESOP is an{" "}
                <strong>exempt loan</strong>: it is exempt from the prohibited-transaction rules
                that would otherwise bar a retirement plan from borrowing to buy its own
                company&rsquo;s stock, provided it is primarily for participants&rsquo; benefit,
                bears a reasonable interest rate, and is secured only by the qualifying employer
                securities it buys. The shares bought with the loan sit in a{" "}
                <strong>suspense account</strong> (a holding account inside the trust) and are
                released into employee accounts as principal and interest are paid, under a
                formula set in Treasury Regulation §54.4975-7(b)(8). A bank&rsquo;s lawyers do
                not have to invent any of this — the form, the collateral, and the release
                mechanics are standard.
              </li>
              <li>
                <strong>Dedicated senior bank debt.</strong> Banks run named ESOP lending units
                — for example, First Midwest Bank announced a national ESOP Finance Group in
                2019, staffed by bankers recruited from the ESOP groups at Fifth Third and MB
                Financial, and Wintrust runs a national ESOP Finance practice. These desks know
                the trustee, the annual valuation, and how to size a loan against the
                company&rsquo;s earnings and <strong>DSCR</strong> (debt-service coverage ratio
                — how many times earnings cover debt payments).
              </li>
              <li>
                <strong>SBA 7(a) loans — a shared door.</strong> The U.S. Small Business
                Administration&rsquo;s 7(a) program (maximum loan $5 million) expressly covers
                change-of-ownership sales to an ESOP <em>or a cooperative</em> — this door is
                not ESOP-only, and this lesson will not pretend otherwise. ESOP transactions do
                have their own specific SBA rules; those details belong to Lesson 2.2, Financing
                the Transaction, where they can be checked against the SBA&rsquo;s own text.
              </li>
              <li>
                <strong>Seller notes — a standard layer, not an improvisation.</strong>{" "}
                Subordinated seller financing (subordinated = the seller is repaid after the
                senior bank lender) is an expected layer of an ESOP stack, with market
                conventions lenders price around because they have seen the form before; some
                deals add warrants or other return features, which are deal-specific.{" "}
                <strong>Forhemit&rsquo;s published calculator model</strong> — labelled as a
                model, not a market guarantee — typically shows the seller receiving{" "}
                <strong>30–40% cash at closing</strong> and{" "}
                <strong>60–70% as a seller note</strong>, with the note modelled at 6–8%
                interest-only over 7 years.
              </li>
              <li>
                <strong>Subordinated / mezzanine debt.</strong> Published ESOP financing
                structures are routinely drawn as layers — senior bank debt, then subordinated
                or mezzanine debt (debt that sits between senior debt and equity in repayment
                order), then seller paper — because a market of providers works in each layer.
              </li>
              <li>
                <strong>Why lenders are comfortable — the cash-flow engine.</strong> Company
                contributions used to repay ESOP acquisition debt are tax-deductible, and a 100%
                S-corp ESOP pays no federal income tax on its earnings (the shield, §2). Both
                improve the cash available to service debt. Add an independent trustee as the
                lender&rsquo;s counterparty and an annual independent valuation as an ongoing
                mark of what the collateral is worth, and the lender gets a monitoring package
                it recognises.
              </li>
            </ol>
            <h3 className="edu-h3">3b. The co-op reality — assembled, mission-led, smaller tickets</h3>
            <ol>
              <li>
                <strong>No exempt-loan statute, no standard leveraged form.</strong> Nothing in
                federal law gives a co-op conversion the §4975(d)(3) machinery. Each
                conversion&rsquo;s financing is substantially built for that deal.
              </li>
              <li>
                <strong>Member equity cannot fund a buyout — by design.</strong> The membership
                share is deliberately kept affordable. The Cooperative Fund of New England
                (CFNE), reporting on its own conversion deals (2018), puts it structurally:
                worker voting shares generally provide{" "}
                <strong>less than 10% of the capital needed</strong> at acquisition, because
                workers often have little wealth to invest.
              </li>
              <li>
                <strong>The seller note is a layer — and then there is a gap.</strong> In
                CFNE&rsquo;s reported conversion deals (2018), sellers generally limited their
                own financing to about 25% of the deal, as a subordinated loan. Senior loans
                from co-op lenders were generally limited to available collateral — &ldquo;which
                usually results in a financing gap,&rdquo; in CFNE&rsquo;s words — filled case
                by case, including loans from customers, subsets of workers, and vendors.
                Creative, committed, and bespoke: not a stack a seller can price in advance.
              </li>
              <li>
                <strong>The lenders are specialists, not mainstream desks.</strong> National
                Cooperative Bank (NCB) — chartered by Congress in 1978 and the only U.S. bank
                dedicated to cooperatives — lends across the co-op sector, and itself partners
                with and funds smaller CDFIs (community development financial institutions —
                mission lenders certified to serve markets conventional finance underserves)
                because it cannot always lend directly to small or start-up co-ops. Those CDFIs
                include Shared Capital Cooperative (a national cooperative loan fund specialising
                in smaller co-op loans, often in the $50,000–$2 million range) and CFNE (patient
                capital to New England co-ops since 1975). Knowledgeable and values-aligned —
                and working with smaller balance sheets and ticket sizes than the commercial
                ESOP lending market.
              </li>
              <li>
                <strong>Why mainstream lenders hesitate — stated fairly.</strong> CFNE and
                Project Equity&rsquo;s field study name the same obstacles: conventional lenders
                are sceptical of businesses with many owners that do not offer outside capital
                voting shares; the model is unfamiliar, so underwriting is customised and
                transaction costs run high; and returns to outside capital are structurally
                constrained in a co-op, which limits the supply of patient risk capital. None of
                that is a judgement on co-ops. It is a description of the capital market they
                have to raise in.
              </li>
            </ol>
            <h3 className="edu-h3">3c. What this means for you</h3>
            <ul>
              <li>
                <strong>Owner:</strong> If you need fair market value, real cash at closing, and
                a timetable, the ESOP financing path exists today at banks that have closed these
                loans for years. A co-op conversion will likely mean less cash up front and a
                payout assembled over a longer period. Price that honestly before you choose on
                values alone.
              </li>
              <li>
                <strong>Professional (CPA, attorney, wealth manager, broker):</strong> Do not
                present the two as interchangeable financing options to a client. Run the capital
                stack first — it usually decides the structure. See{" "}
                <Link href="/education/for-professionals">/education/for-professionals</Link>.
              </li>
              <li>
                <strong>Practitioner / lender:</strong> ESOP means standard documents, standard
                intercreditor expectations (the agreed order in which lenders are repaid), and
                standard monitoring. Co-op means bespoke underwriting — underwrite the bylaws
                and the governance, not just the cash flow.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <p className="ink-kicker">4 · Decision guide</p>
          <h2>Decision guide</h2>
          <div className="edu-body">
            <ul>
              <li>
                <strong>Choose an ESOP if:</strong> 20+ employees, profitable, you need a
                financed exit at fair market value, the tax structure matters, and board-led
                governance is acceptable to you.
              </li>
              <li>
                <strong>Choose a worker co-op if:</strong> your team is small, democratic
                control is non-negotiable, the buyout value is modest enough to assemble, and
                low running cost matters more than cash at closing.
              </li>
              <li>
                <strong>Consider an EOT if:</strong> you want collective ownership without
                individual retirement accounts and a simpler structure than an ESOP, and you can
                accept an earnings-funded payout over time. Full comparison: Lesson 3.6, ESOP
                vs. the Alternatives (Phase C).
              </li>
            </ul>
          </div>

          <p className="ink-kicker" style={{ marginTop: 64 }}>
            5 · Worked example
          </p>
          <h2>Meridian, both ways — the worked example</h2>
          <div className="edu-body">
            <p>
              <strong>Meridian Fabrication (fictional)</strong> — $18M revenue, $3.6M EBITDA
              (earnings before interest, taxes, depreciation, and amortisation), 64 employees,
              founder age 62. Meridian appears in every lesson in this section.
            </p>
          </div>
          <div className="ink-compare-grid ink-grid-2">
            <article className="ink-compare-card">
              <h3>As an ESOP sale</h3>
              <ul>
                <li>
                  Meridian clears the size and profit shape this structure is built for. An
                  independent appraiser sets fair market value; an independent trustee
                  negotiates it. The purchase is financed with the standard stack in §3a —
                  senior bank debt plus a seller note — and on Forhemit&rsquo;s published
                  calculator <em>model</em> (not a promise, and not a valuation of Meridian) the
                  founder would typically see 30–40% of the price as cash at closing and 60–70%
                  as a seller note, modelled at 6–8% interest-only over 7 years. The
                  founder&rsquo;s exact dollars depend on the appraised value, which no lesson
                  can state in advance — anyone who quotes Meridian a price before an appraisal
                  is guessing.
                </li>
              </ul>
            </article>
            <article className="ink-compare-card">
              <h3>As a worker co-op conversion</h3>
              <ul>
                <li>
                  Run the membership arithmetic. Even if every one of Meridian&rsquo;s 64
                  workers bought a membership share at the top of the range in §1, member equity
                  would still be a small fraction of any plausible purchase price for an
                  $18M-revenue business — consistent with CFNE&rsquo;s reported conversion
                  deals (2018), in which worker shares generally supply under 10% of acquisition
                  capital. The rest would have to be assembled: a seller note the founder agrees
                  to carry, senior debt from a co-op lender sized against collateral, and likely
                  a remaining gap to fill. That can be the right answer if Meridian&rsquo;s team
                  values democratic control above the founder&rsquo;s cash at closing. It is a
                  different — slower, less certain — road to paying a 62-year-old founder out.
                </li>
              </ul>
            </article>
          </div>

          <p className="ink-kicker" style={{ marginTop: 64 }}>
            Check yourself
          </p>
          <h2>Check yourself</h2>
          <div className="edu-check-list">
            <div className="edu-check-item">
              <p className="edu-check-q">
                Who negotiates the price in an ESOP, and who decides it in a worker co-op?
              </p>
              <p className="edu-check-a">
                <strong>Answer:</strong> In an ESOP, an independent trustee negotiates on the
                employees&rsquo; behalf, advised by an independent appraiser — the employees do
                not negotiate, and neither does the seller&rsquo;s side set the price alone. In
                a worker co-op, the members and the company agree the price directly — which is
                why what they can fund matters so much.
              </p>
            </div>
            <div className="edu-check-item">
              <p className="edu-check-q">
                Name two ESOP financing vehicles a co-op buyout does not have in standard form.
              </p>
              <p className="edu-check-a">
                <strong>Answer:</strong> Any two of: the statutory leveraged exempt loan under
                IRC §4975(d)(3); dedicated commercial-bank ESOP lending desks offering senior
                debt against the standard structure; the seller note as a conventional, expected
                stack layer at modelled market terms. (SBA 7(a) is <strong>not</strong> a
                correct answer — cooperatives can use it too; §3a.)
              </p>
            </div>
            <div className="edu-check-item">
              <p className="edu-check-q">Why can&rsquo;t membership shares finance a buyout?</p>
              <p className="edu-check-a">
                <strong>Answer:</strong> They are deliberately priced to stay affordable — that
                is what keeps ownership open to every worker. Affordable shares from a workforce
                with modest wealth add up to a small fraction (in CFNE&rsquo;s reported
                conversion deals (2018), generally under 10%) of a multi-million-dollar purchase
                price.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="edu-sources">
        <div className="ink-wrap">
          <h2>Sources</h2>
          <p>Primary first.</p>
          <ul>
            <li>
              Internal Revenue Code §4975(d)(3) (exempt loans) and §4975(e)(7) (ESOP definition);
              Treasury Regulation §54.4975-7(b)(8) (suspense-account release formula).
            </li>
            <li>
              Internal Revenue Code §1042 (deferral on qualifying sales to an ESOP or an eligible
              worker-owned cooperative).
            </li>
            <li>
              Internal Revenue Code §§1381–1388, Subchapter T (cooperatives and their patrons),
              esp. §1382(b) (patronage dividends) and §1385 (patron inclusion).
            </li>
            <li>
              U.S. Small Business Administration, 7(a) loan programme — change-of-ownership
              coverage including ESOP and cooperative sales; maximum loan $5 million (as
              summarised in BDO, <em>SBA 7(a) ESOP Financing Guide</em>).
            </li>
            <li>
              NCEO, <em>Becoming a Better B Corp</em> (ESOP / worker cooperative / EOT comparison:
              trustee as legal shareholder, pass-through voting, membership buy-in, one share one
              vote).
            </li>
            <li>
              NCEOC, <em>FAQ</em> and{" "}
              <em>Which Type of Employee Ownership Is Right for Your Business?</em>{" "}
              (membership-share range; ESOP as the regulated, most expensive model; no annual
              valuation for co-ops/EOTs).
            </li>
            <li>
              Cooperative Fund of New England, &ldquo;Are Cooperatives Really So Difficult to
              Finance?&rdquo; (2018) — worker shares &lt;10% of acquisition capital; seller
              financing ~25% in its deals; collateral-limited senior debt and the resulting
              financing gap.
            </li>
            <li>
              Project Equity, <em>Addressing the Risk Capital Gap for Worker Coop Conversions</em>{" "}
              (2017) — field-level capital challenges.
            </li>
            <li>
              First Midwest Bank press release, 22 July 2019 (national ESOP Finance Group); U.S.
              Federation of Worker Cooperatives / National Cooperative Bank (NCB chartered 1978;
              partnership with CFNE, Shared Capital Cooperative, LEAF).
            </li>
          </ul>
          <p>
            <strong>Disclaimer:</strong> This lesson is educational only. It is not tax, legal, or
            financial advice, and it is not a recommendation of any structure for any specific
            company. Consult your own CPA, attorney, and advisors before acting on anything here.
          </p>
        </div>
      </section>

      <section className="edu-next">
        <div className="ink-wrap">
          <h2>Next step</h2>
          <p>
            Continue to the <strong>Glossary</strong> — the end of Level 1 — where every term in
            this lesson is defined in one place. (Lesson 2.2, Financing the Transaction — where
            the ESOP stack in §3a gets its full lesson — arrives with Phase B.)
          </p>
          <Link className="edu-next-link" href="/education/glossary">
            Continue to the Glossary
          </Link>
        </div>
      </section>
    </div>
  );
}
