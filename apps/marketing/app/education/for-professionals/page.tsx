import type { Metadata } from "next";
import Link from "next/link";
import { ogMetadata } from "@/lib/og";
import "../../home/styles/home-ink.css";
import "../education.css";

const title = "For Professionals";
const description =
  "The professional's path through Forhemit's ESOP education — six lessons in the order your clients' questions actually arrive, a small kit you can forward, and how Forhemit works with referring professionals today. Free and ungated.";

export const metadata: Metadata = {
  title,
  description,
  ...ogMetadata({
    file: "og-image.png",
    title,
    description,
    path: "/education/for-professionals",
  }),
};

/**
 * /education/for-professionals — For Professionals track landing, Phase A.
 * Copy: ruled draft 2026-12-02 (panel rulings applied), built exactly as
 * drafted. Phase B/C lessons appear as unlinked roadmap rows (FP-D6);
 * the only next step is Lesson 1.2 (FP-D9) — no contact CTA.
 */
export default function ForProfessionalsPage() {
  return (
    <div className="home-ink edu">
      <section className="ink-page-hero">
        <div className="ink-wrap">
          <p className="ink-kicker">ESOP Education · For Professionals</p>
          <h1>
            You don&rsquo;t have to become an ESOP expert. You need a path you
            can trust — and one link you can send your client.
          </h1>
          <p className="ink-section-lede">
            Your client will ask you about selling to their employees long
            before they ask an ESOP firm. This page gives you the
            professional&rsquo;s path through Forhemit&rsquo;s ESOP education
            — six lessons in the order your clients&rsquo; questions actually
            arrive — and a small kit you can forward without handing your
            client to a sales process. Your client stays yours, your work
            stays yours: Forhemit coordinates transitions; it does not do your
            valuation, legal, tax, or lending work.
          </p>
          <div className="edu-strip">
            <div className="edu-strip-col">
              <h2>This track is</h2>
              <ul>
                <li>
                  A reading path sequenced for the questions clients ask their
                  advisors first
                </li>
                <li>
                  Education you can forward to a client as-is, free and ungated
                </li>
                <li>
                  Written so your role is clearer at the end than at the start
                </li>
              </ul>
            </div>
            <div className="edu-strip-col edu-strip-not">
              <h2>This track is not</h2>
              <ul>
                <li>
                  A partnership pitch — that conversation lives on your
                  profession page, linked at the foot of this one
                </li>
                <li>
                  A gated lead magnet — nothing here asks your client for an
                  email address
                </li>
                <li>
                  A substitute for your advice — your judgement about your
                  client governs, always
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <p className="ink-kicker">Start here</p>
          <h2>Start here: the promise, in plain terms</h2>
          <div className="edu-body">
            <p>
              You are probably on this page for one of three reasons. A client
              has mentioned selling to their employees. A client is talking to
              a buyer and you want them to see every route before they sign.
              Or another advisor has raised ESOPs and you want to check the
              ground before you respond.
            </p>
            <p>
              You do not need to master ESOPs to serve that client well. You
              need to know what an ESOP is not, how the money works, where the
              tax actually sits, who controls what, and how an ESOP honestly
              compares with the alternatives. That is exactly the order of
              the path below — and it is the whole of it. Six lessons. Nothing
              else is asked of you.
            </p>
          </div>
          <div className="ink-proof-grid">
            <article className="ink-proof-card">
              <h3>A client mentioned it</h3>
              <p>Same first lesson: 1.2 — What an ESOP Is Not.</p>
            </article>
            <article className="ink-proof-card">
              <h3>A client is talking to a buyer</h3>
              <p>Same first lesson: 1.2 — What an ESOP Is Not.</p>
            </article>
            <article className="ink-proof-card">
              <h3>Another advisor raised it</h3>
              <p>Same first lesson: 1.2 — What an ESOP Is Not.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <p className="ink-kicker">Myth and reality</p>
          <h2>Myth &rarr; Reality</h2>
          <div className="ink-compare-grid ink-grid-2">
            <article className="ink-compare-card">
              <h3>Myth</h3>
              <ul>
                <li>
                  &ldquo;If I send my client to an ESOP firm, I lose the
                  client — and probably my part of the work.&rdquo;
                </li>
              </ul>
            </article>
            <article className="ink-compare-card ink-featured">
              <h3>Reality</h3>
              <ul>
                <li>
                  An ESOP transaction is built out of separate, independent
                  roles, and the field&rsquo;s own guidance insists on them:
                  an independent appraiser with no ties to the other advisors,
                  separate counsel for separate parties, the client&rsquo;s
                  own tax advisors modelling the tax.{" "}
                  <em>
                    (Sources: NCEO, &ldquo;A Guide to Selecting Employee
                    Ownership Advisors&rdquo;; Journal of Accountancy, April
                    2025.)
                  </em>{" "}
                  Forhemit&rsquo;s part is coordination — sequence, documents,
                  deadlines. The valuation is an independent appraiser&rsquo;s.
                  The legal work is counsel&rsquo;s. The lending is a
                  lender&rsquo;s. The tax work is yours. A structure that
                  requires your work cannot be a plan to take it.
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <p className="ink-kicker">Our practice today</p>
          <h2>How we work with referring professionals today</h2>
          <div className="edu-body">
            <p>
              This is stated here, in one place, so you can check it before
              you forward anything. It describes our practice today — how we
              work now — rather than a contractual commitment:
            </p>
            <ol>
              <li>
                <strong>Your client relationship comes first in practice.</strong>{" "}
                Our practice today is to work with a client through the
                professional who introduced them: we coordinate the ESOP
                transition, and we do not offer CPA, legal, wealth-management,
                or brokerage services to that client. Judge us by that pattern
                of work as you see it, case by case.
              </li>
              <li>
                <strong>Your work stays yours.</strong> Forhemit does not do
                valuation, due diligence, lending, or legal work, and does not
                give your client tax or legal advice. Where a transaction
                needs an independent appraiser, trustee, lender, or counsel,
                those are independent parties — that independence is a legal
                feature of an ESOP, not a courtesy.
              </li>
              <li>
                <strong>
                  Forhemit&rsquo;s fee never touches your economics or your
                  client&rsquo;s proceeds.
                </strong>{" "}
                The Managed fee is fixed by tier — $75,000 (EBITDA under $5M) / $100,000
                ($5M to under $10M) / $125,000 ($10M and above), based on QofE-normalised
                TTM EBITDA — paid by the operating company in gate-tied milestones, never from
                the seller&rsquo;s proceeds, and it never reduces a broker&rsquo;s commission.
                The retainer is refunded in full if Forhemit declines, and refunded if a deal dies at a gate before Gate 1 clears. The
                entry route, Self Guided, is $3,000 one-time, credited toward Custom or Managed
                within 12 months.
              </li>
              <li>
                <strong>
                  What you send your client is education, not a funnel.
                </strong>{" "}
                Every lesson is free and ungated. Lessons carry one soft
                next-step each and no repeated sales bars — so the link you
                forward behaves the way you would want it to in front of your
                client.
              </li>
              <li>
                <strong>We are new, and we say so.</strong> Forhemit PBC was
                founded in 2026, in San Francisco. Judge this section by
                whether its sources check out — every lesson carries them.
              </li>
            </ol>
          </div>
          <p className="ink-kicker" style={{ marginTop: 48 }}>
            The Managed fee, by tier
          </p>
          <div className="edu-table-wrap" style={{ marginTop: 16 }}>
            <table className="edu-table">
              <thead>
                <tr>
                  <th scope="col">Tier</th>
                  <th scope="col">Managed fee</th>
                  <th scope="col">Paid by</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Tier 1</th>
                  <td>
                    <strong>$75,000</strong>
                  </td>
                  <td>The operating company</td>
                </tr>
                <tr>
                  <th scope="row">Tier 2</th>
                  <td>
                    <strong>$100,000</strong>
                  </td>
                  <td>The operating company</td>
                </tr>
                <tr>
                  <th scope="row">Tier 3</th>
                  <td>
                    <strong>$125,000</strong>
                  </td>
                  <td>The operating company</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <p className="ink-kicker">The path</p>
          <h2>
            The professional&rsquo;s path — six lessons, in your clients&rsquo;
            order
          </h2>
          <div className="edu-body">
            <p>
              <strong>How to use this table:</strong> Lesson 1.2 is live now
              and is the lesson to read first and to send first. The other
              five are the road ahead — Phase B (Lessons 2.2–2.4) and Phase C
              (Lessons 3.2, 3.6) of this same education section. They are
              listed without links until they exist; when each phase
              publishes, its rows below become links and nothing else on this
              page changes. If your client is starting from zero, send them
              to 1.1 <em>What is an ESOP?</em> first — it leads this section —
              and then bring them back to 1.2.
            </p>
          </div>
          <figure className="edu-visual">
            <svg
              viewBox="0 0 920 168"
              role="img"
              aria-labelledby="fp-path-title"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title id="fp-path-title">
                The professional&rsquo;s path: six lessons in order — 1.2 live,
                2.2 to 2.4 in Phase B, 3.2 and 3.6 in Phase C
              </title>
              <line
                x1="70"
                y1="52"
                x2="850"
                y2="52"
                stroke="#c9d4cc"
                strokeWidth="3"
              />
              <g fontFamily="inherit" textAnchor="middle">
                <circle cx="70" cy="52" r="27" fill="#2e7d52" />
                <text x="70" y="58" fontSize="15" fontWeight="700" fill="#ffffff">
                  1.2
                </text>
                <text x="70" y="106" fontSize="13" fontWeight="700" fill="#14201a">
                  What an ESOP Is Not
                </text>
                <text x="70" y="128" fontSize="12" fill="#2e7d52">
                  Live — start here
                </text>
                <circle cx="226" cy="52" r="27" fill="#ffffff" stroke="#8a9a90" strokeWidth="2" />
                <text x="226" y="58" fontSize="15" fontWeight="700" fill="#14201a">
                  2.2
                </text>
                <text x="226" y="106" fontSize="13" fontWeight="700" fill="#14201a">
                  Financing
                </text>
                <text x="226" y="128" fontSize="12" fill="#5c6b61">
                  Roadmap — Phase B
                </text>
                <circle cx="382" cy="52" r="27" fill="#ffffff" stroke="#8a9a90" strokeWidth="2" />
                <text x="382" y="58" fontSize="15" fontWeight="700" fill="#14201a">
                  2.3
                </text>
                <text x="382" y="106" fontSize="13" fontWeight="700" fill="#14201a">
                  Taxes
                </text>
                <text x="382" y="128" fontSize="12" fill="#5c6b61">
                  Roadmap — Phase B
                </text>
                <circle cx="538" cy="52" r="27" fill="#ffffff" stroke="#8a9a90" strokeWidth="2" />
                <text x="538" y="58" fontSize="15" fontWeight="700" fill="#14201a">
                  2.4
                </text>
                <text x="538" y="106" fontSize="13" fontWeight="700" fill="#14201a">
                  Governance
                </text>
                <text x="538" y="128" fontSize="12" fill="#5c6b61">
                  Roadmap — Phase B
                </text>
                <circle cx="694" cy="52" r="27" fill="#ffffff" stroke="#8a9a90" strokeWidth="2" />
                <text x="694" y="58" fontSize="15" fontWeight="700" fill="#14201a">
                  3.2
                </text>
                <text x="694" y="106" fontSize="13" fontWeight="700" fill="#14201a">
                  §1042 Deep Dive
                </text>
                <text x="694" y="128" fontSize="12" fill="#5c6b61">
                  Roadmap — Phase C
                </text>
                <circle cx="850" cy="52" r="27" fill="#ffffff" stroke="#8a9a90" strokeWidth="2" />
                <text x="850" y="58" fontSize="15" fontWeight="700" fill="#14201a">
                  3.6
                </text>
                <text x="850" y="106" fontSize="13" fontWeight="700" fill="#14201a">
                  The Alternatives
                </text>
                <text x="850" y="128" fontSize="12" fill="#5c6b61">
                  Roadmap — Phase C
                </text>
              </g>
            </svg>
            <figcaption>
              Six lessons, in the order your clients&rsquo; questions arrive.
              The first is live; the rest are the published roadmap for this
              section.
            </figcaption>
          </figure>
          <div className="edu-table-wrap">
            <table className="edu-table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Lesson</th>
                  <th scope="col">The client question it answers</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1</th>
                  <td>
                    <Link href="/education/what-an-esop-is-not">
                      <strong>1.2 — What an ESOP Is Not</strong>
                    </Link>
                  </td>
                  <td>
                    &ldquo;Isn&rsquo;t it tax-free / don&rsquo;t the employees
                    pay / don&rsquo;t I lose control?&rdquo; — the
                    misconceptions, cleared first
                  </td>
                  <td>
                    <strong>Live — start here</strong>
                  </td>
                </tr>
                <tr>
                  <th scope="row">2</th>
                  <td>
                    <strong>2.2 — Financing the Transaction</strong>
                  </td>
                  <td>
                    &ldquo;Can this actually be paid for, and how?&rdquo; — the
                    leveraged ESOP loan (IRC §4975(d)(3)), bank debt, and the
                    seller note
                  </td>
                  <td>Roadmap — Phase B</td>
                </tr>
                <tr>
                  <th scope="row">3</th>
                  <td>
                    <strong>2.3 — Taxes: What Is True, What Is Not</strong>
                  </td>
                  <td>
                    &ldquo;Where does the tax actually sit?&rdquo; — seller,
                    company, and employee pictures, kept separate; §1042 is
                    deferral, never &ldquo;tax-free&rdquo;
                  </td>
                  <td>Roadmap — Phase B</td>
                </tr>
                <tr>
                  <th scope="row">4</th>
                  <td>
                    <strong>2.4 — Governance &amp; Fiduciary Duty</strong>
                  </td>
                  <td>
                    &ldquo;Who controls the company, and who is
                    watching?&rdquo; — board, trustee, ERISA fiduciary duty
                  </td>
                  <td>Roadmap — Phase B</td>
                </tr>
                <tr>
                  <th scope="row">5</th>
                  <td>
                    <strong>3.2 — §1042 Deep Dive</strong>
                  </td>
                  <td>
                    &ldquo;Does my client qualify, and what must they do with
                    the proceeds?&rdquo; — eligibility and qualified
                    replacement property, in depth
                  </td>
                  <td>Roadmap — Phase C</td>
                </tr>
                <tr>
                  <th scope="row">6</th>
                  <td>
                    <strong>3.6 — ESOP vs the Alternatives</strong>
                  </td>
                  <td>
                    &ldquo;How does this honestly compare?&rdquo; — third-party
                    sale, PE, MBO, co-op, and EOT, including where an ESOP
                    loses
                  </td>
                  <td>Roadmap — Phase C</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <p className="ink-kicker">By profession</p>
          <h2>Where you come in — by profession</h2>
          <div className="ink-proof-grid ink-grid-4">
            <Link href="/accounting-firms" className="ink-proof-card">
              <h3>The CPA</h3>
              <p>
                Your moments are the tax modelling (§1042 deferral is a
                modelling exercise, and it is yours), quality of earnings, and
                the ongoing accounting reality of an employee-owned company —
                an ESOP creates annual work, not a closing and a goodbye. Your
                deep lesson on this path is 2.3.
              </p>
              <span className="ink-go">Accounting firms</span>
            </Link>
            <Link href="/legal-practices" className="ink-proof-card">
              <h3>The attorney</h3>
              <p>
                Your moments are structure, documents, and fiduciary process —
                and the standing rule that separate parties have separate
                counsel. Your deep lesson is 2.4.
              </p>
              <span className="ink-go">Legal practices</span>
            </Link>
            <Link href="/wealth-managers" className="ink-proof-card">
              <h3>The wealth manager</h3>
              <p>
                Your moments come at and after closing — cash at close, the
                seller note as an asset, and the reinvestment decisions a
                §1042 election creates. Your deep lesson is 3.2.
              </p>
              <span className="ink-go">Wealth managers</span>
            </Link>
            <Link href="/brokers" className="ink-proof-card">
              <h3>The broker</h3>
              <p>
                Your protection is written into the fee structure above —
                Forhemit&rsquo;s fee is paid by the operating company and
                never reduces your commission — and fair market value is set
                by an independent appraiser and negotiated by an independent
                trustee, not discounted in a back room. Your deep lesson is
                2.2.
              </p>
              <span className="ink-go">Brokers</span>
            </Link>
          </div>
          <div className="edu-callout">
            <span className="edu-badge">Worked example</span>
            <p>
              <strong>Meridian, through your eyes.</strong> Meridian
              Fabrication is fictional — $18M revenue, $3.6M EBITDA, 64
              employees, founder age 62 — and it runs through every lesson in
              this section. On this track, watch what Meridian asks of its
              professionals: its CPA models the deferral and the
              company&rsquo;s post-close tax picture as two separate
              exercises; its founder&rsquo;s wealth advisor plans around a
              sale financed with senior bank debt plus a seller note — the exact
              cash-at-close and seller-note split depends on lender underwriting
              and appraised value (Forhemit&rsquo;s published calculator uses an
              illustrative 30–40% cash / 60–70% seller-note model at 6–8%
              interest-only over 7 years, not a fixed standard or guarantee);
              and at $3.6M EBITDA, Meridian sits in Managed Tier 1, so
              its professionals can tell it on day one that Forhemit&rsquo;s
              fee is $75,000, paid by the company. No surprises is the
              product.
            </p>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <p className="ink-kicker">State taxes</p>
          <h2>State tax note</h2>
          <div className="edu-body">
            <p>
              State treatment of a §1042 election varies by state — check
              yours with your own tax adviser
            </p>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <p className="ink-kicker">The kit</p>
          <h2>The &ldquo;send this to a client&rdquo; kit</h2>
          <div className="edu-body">
            <p>
              Everything in the kit is free and ungated. There is no form
              between your client and any item in it.
            </p>
          </div>
          <figure className="edu-visual">
            <svg
              viewBox="0 0 920 300"
              role="img"
              aria-labelledby="fp-kit-title"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title id="fp-kit-title">
                Mock of the ESOP vs EOT one-pager&rsquo;s first panel: two
                columns comparing the two routes on one page
              </title>
              <rect
                x="230"
                y="18"
                width="460"
                height="264"
                rx="10"
                fill="#ffffff"
                stroke="#8a9a90"
                strokeWidth="2"
              />
              <rect x="230" y="18" width="460" height="46" rx="10" fill="#14201a" />
              <text
                x="460"
                y="48"
                fontSize="16"
                fontWeight="700"
                fill="#ffffff"
                textAnchor="middle"
                fontFamily="inherit"
              >
                ESOP vs EOT — one page
              </text>
              <text
                x="345"
                y="94"
                fontSize="14"
                fontWeight="700"
                fill="#2e7d52"
                textAnchor="middle"
                fontFamily="inherit"
              >
                ESOP
              </text>
              <text
                x="575"
                y="94"
                fontSize="14"
                fontWeight="700"
                fill="#14201a"
                textAnchor="middle"
                fontFamily="inherit"
              >
                EOT
              </text>
              <line x1="460" y1="76" x2="460" y2="252" stroke="#c9d4cc" strokeWidth="2" />
              <g fill="#c9d4cc">
                <rect x="258" y="112" width="176" height="9" rx="4" />
                <rect x="258" y="134" width="176" height="9" rx="4" />
                <rect x="258" y="156" width="140" height="9" rx="4" />
                <rect x="258" y="196" width="176" height="9" rx="4" />
                <rect x="258" y="218" width="152" height="9" rx="4" />
                <rect x="486" y="112" width="176" height="9" rx="4" />
                <rect x="486" y="134" width="140" height="9" rx="4" />
                <rect x="486" y="156" width="176" height="9" rx="4" />
                <rect x="486" y="196" width="152" height="9" rx="4" />
                <rect x="486" y="218" width="176" height="9" rx="4" />
              </g>
              <text
                x="345"
                y="186"
                fontSize="11.5"
                fill="#5c6b61"
                textAnchor="middle"
                fontFamily="inherit"
              >
                §1042 deferral · S-corp shield
              </text>
              <text
                x="575"
                y="186"
                fontSize="11.5"
                fill="#5c6b61"
                textAnchor="middle"
                fontFamily="inherit"
              >
                Simpler to set up
              </text>
            </svg>
            <figcaption>
              K2, the ESOP vs EOT one-pager: one page, both routes, the
              concessions printed on it — a comparison a fiduciary can put in
              front of a client without embarrassment.
            </figcaption>
          </figure>
          <div className="edu-table-wrap">
            <table className="edu-table">
              <thead>
                <tr>
                  <th scope="col">Kit item</th>
                  <th scope="col">What it is</th>
                  <th scope="col">Why it&rsquo;s in the kit</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">K1. Lesson 1.2 — What an ESOP Is Not</th>
                  <td>
                    <Link href="/education/what-an-esop-is-not">
                      Lesson 1.2 — What an ESOP Is Not
                    </Link>
                  </td>
                  <td>
                    The misconception-clearer. The safest first thing a client
                    can read, and the item most likely to be forwarded onward
                    by the client themselves
                  </td>
                </tr>
                <tr>
                  <th scope="row">K2. ESOP vs EOT one-pager</th>
                  <td>
                    One-page comparison (existing Forhemit draft asset, to be
                    finalised under its own rulings)
                  </td>
                  <td>
                    Concedes plainly that an EOT is simpler, and leads with
                    §1042 deferral + the S-corp tax shield — a comparison a
                    fiduciary can put in front of a client without
                    embarrassment
                  </td>
                </tr>
                <tr>
                  <th scope="row">K3. This page</th>
                  <td>
                    <Link href="/education/for-professionals">This page</Link>
                  </td>
                  <td>
                    The single link for the client who wants the whole path,
                    not one item — send the client the owners&rsquo; lessons
                    from here via 1.1, keep this URL for yourself and your team
                  </td>
                </tr>
                <tr>
                  <th scope="row">K4. Forwarding script</th>
                  <td>
                    Three sentences the advisor can paste into their own email
                    — the script is rendered in full below
                  </td>
                  <td>
                    Professionals forward what they can send in under a
                    minute, in their own voice&rsquo;s neighbourhood
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="edu-callout">
            <span className="edu-badge">K4 · Forwarding script</span>
            <p>
              &ldquo;A client of mine found this useful and I thought of you:
              it explains what an ESOP is — and, more usefully, what it is
              not — in about ten minutes, with its sources attached. It is
              education, not a pitch, and there is nothing to sign up for. If
              it raises questions, bring them to me and we will work through
              what it would mean for you.&rdquo;
            </p>
          </div>
          <div className="edu-body">
            <h3 className="edu-h3">Kit rules</h3>
            <ul>
              <li>
                Kit items carry Forhemit branding only, plus Forhemit&rsquo;s
                contact line (contact@forhemit.com · (510) 405-4330) and the
                education disclaimer.
              </li>
              <li>
                The kit never asks the client to contact Forhemit as its next
                step. The client&rsquo;s next step is a conversation with{" "}
                <em>you</em>. If a client reaches out to Forhemit directly
                from a kit item, that is their choice, made from public
                contact details — the kit does not engineer it.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="ink-light ink-section-pad" style={{ paddingTop: 0 }}>
        <div className="ink-wrap">
          <p className="ink-kicker">Check yourself</p>
          <h2>Check yourself</h2>
          <div className="edu-check-list">
            <div className="edu-check-item">
              <p className="edu-check-q">
                Your client says an ESOP sale is &ldquo;tax-free.&rdquo; What
                is the accurate one-line correction?
              </p>
              <p className="edu-check-a">
                <strong>Answer:</strong> A qualifying seller can{" "}
                <strong>defer</strong> capital-gains tax under §1042 by
                reinvesting in qualified replacement property — deferral, not
                exemption, and only if the requirements are met. (Lesson 2.3 /
                deep dive 3.2, on the roadmap.)
              </p>
            </div>
            <div className="edu-check-item">
              <p className="edu-check-q">
                Who sets the price your client is paid, and who negotiates it
                for the employees?
              </p>
              <p className="edu-check-a">
                <strong>Answer:</strong> An independent appraiser sets fair
                market value; an independent trustee negotiates on the
                employees&rsquo; side. Not Forhemit, and not the employees
                directly. (Lesson 2.4, on the roadmap.)
              </p>
            </div>
            <div className="edu-check-item">
              <p className="edu-check-q">
                Does Forhemit&rsquo;s fee come out of the seller&rsquo;s
                proceeds or a broker&rsquo;s commission?
              </p>
              <p className="edu-check-a">
                <strong>Answer:</strong> Neither. It is a fixed tiered fee
                paid by the operating company at roadmap gates. (§3 above.)
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="edu-sources">
        <div className="ink-wrap">
          <p className="ink-kicker">Sources</p>
          <h2>Sources &amp; further reading</h2>
          <ul>
            <li>
              IRC §4975(e)(7) — ESOP definition · IRC §4975(d)(3) — leveraged
              ESOP exempt loan · IRC §1042 — deferral and qualified
              replacement property · IRC §409(p) — S-corp ESOP anti-abuse.
            </li>
            <li>
              ERISA fiduciary framework; U.S. Department of Labor (EBSA)
              guidance on ESOP valuation and fiduciary responsibility.
            </li>
            <li>
              SBA 7(a) standard operating procedure — ESOP loan treatment.
            </li>
            <li>
              National Center for Employee Ownership (NCEO) — &ldquo;A Guide
              to Selecting Employee Ownership Advisors&rdquo;; &ldquo;ESOPs
              for CPAs and their Clients.&rdquo;
            </li>
            <li>
              Journal of Accountancy, April 2025 — ESOP practice management
              for accounting firms (hosted by DOL EBSA).
            </li>
            <li>The ESOP Association — professional community and advisory committees.</li>
            <li>
              Washington Society of CPAs — ESOP Series, including
              &ldquo;ESOPs: What To Say When A Client Asks.&rdquo;
            </li>
          </ul>
          <p>
            This page is education only. It is not tax, legal, or financial
            advice, and it is not a substitute for advice about a specific
            client or company. Forhemit PBC, founded 2026, San Francisco, CA —
            contact@forhemit.com · (510) 405-4330.
          </p>
        </div>
      </section>

      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <p className="ink-kicker">Your profession page</p>
          <h2>Your profession page, and the one next step</h2>
          <div className="edu-body">
            <p>
              This page is the education track. The partnership conversation —
              how an introduction works, in the abstract first, named clients
              only when you are ready and with you present — lives on your
              profession page: CPAs →{" "}
              <Link href="/accounting-firms">/accounting-firms</Link> ·
              Attorneys → <Link href="/legal-practices">/legal-practices</Link>{" "}
              · Wealth Managers →{" "}
              <Link href="/wealth-managers">/wealth-managers</Link> · Brokers
              → <Link href="/brokers">/brokers</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="edu-next">
        <div className="ink-wrap">
          <p className="ink-kicker">The one next step</p>
          <h2>Read the lesson, then decide</h2>
          <p>
            Read Lesson 1.2 — <em>What an ESOP Is Not</em> — and decide whether
            you would send it to a client. That decision is the whole test of
            this section, and we would rather you make it on the lesson than
            on anything written here.
          </p>
          <Link href="/education/what-an-esop-is-not" className="edu-next-link">
            Read Lesson 1.2 — What an ESOP Is Not
          </Link>
        </div>
      </section>
    </div>
  );
}
