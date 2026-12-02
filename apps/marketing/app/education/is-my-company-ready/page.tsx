import type { Metadata } from "next";
import Link from "next/link";
import "../../home/styles/home-ink.css";
import "../education.css";

export const metadata: Metadata = {
  title: "Is My Company Ready?",
  alternates: { canonical: "/education/is-my-company-ready" },
  description:
    "An ESOP is not for every company, and readiness is not a feeling. Lesson 1.4 gives you the screen \u2014 profitable, $3M+ revenue, 20+ verifiable U.S. employees, leadership beyond the owner, clean financials, a timeline you can name \u2014 shows two companies against it, and lets you test your own.",
  openGraph: {
    title: "Is My Company Ready?",
    description:
      "An ESOP is not for every company, and readiness is not a feeling. Lesson 1.4 gives you the screen \u2014 profitable, $3M+ revenue, 20+ verifiable U.S. employees, leadership beyond the owner, clean financials, a timeline you can name \u2014 shows two companies against it, and lets you test your own.",
    url: "/education/is-my-company-ready",
    type: "article",
  },
};

export default function IsMyCompanyReadyPage() {
  return (
    <div className="home-ink edu">
      {/* ── Block 1 — Header + Is / Is Not strip ── */}
      <section className="ink-page-hero">
        <div className="ink-wrap">
          <p className="ink-kicker">ESOP Education · Lesson 1.4</p>
          <h1>Is my company ready?</h1>
          <p className="ink-section-lede">
            An ESOP is not for every company, and readiness is not a feeling
            — it is a short list of things that are either true about your
            company today or not yet true. This lesson gives you that list,
            shows you two companies against it, and lets you test your own
            company against it in about two minutes. Nothing here is gated,
            and nothing you answer here is sent anywhere.
          </p>
          <div className="edu-strip">
            <div className="edu-strip-col">
              <h3>An ESOP-Ready Company Is</h3>
              <ul>
                <li>
                  Profitable, big enough for the costs and the financing to
                  make sense, and able to run without depending on one person
                </li>
              </ul>
            </div>
            <div className="edu-strip-col edu-strip-not">
              <h3>Readiness Is Not</h3>
              <ul>
                <li>
                  A prize for the biggest companies, or a rescue plan for a
                  struggling one
                </li>
              </ul>
            </div>
            <div className="edu-strip-col">
              <h3>The Screen in This Lesson Is</h3>
              <ul>
                <li>
                  An honest first sort — ready for a Managed conversation,
                  ready for Self Guided, or not yet, with a named thing to fix
                  first
                </li>
              </ul>
            </div>
            <div className="edu-strip-col edu-strip-not">
              <h3>The Screen Is Not</h3>
              <ul>
                <li>
                  A verdict on your company&rsquo;s worth, or a promise that
                  any route will end in a closed deal
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Block 2 — The screen, and why each line is on it ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <div className="edu-body">
            <p>
              <em>Terms used on this page:</em> <strong>EBITDA</strong> —
              earnings before interest, taxes, depreciation, and amortisation;
              the profit measure lenders and valuers start from [see the{" "}
              <Link href="/education/glossary">Glossary</Link>].{" "}
              <strong>TTM</strong> — trailing twelve months, the most recent
              full year of results. <strong>QofE-normalised</strong> — adjusted
              by a Quality of Earnings review so one-off items do not inflate
              or deflate that profit figure [see the{" "}
              <Link href="/education/glossary">Glossary</Link>].
            </p>
            <h2 className="edu-h3">The screen, and why each line is on it</h2>
            <p>
              Readiness is six things. None of them is about whether you{" "}
              <em>deserve</em> an ESOP. Each one is there because something
              downstream — a lender, an independent trustee, an independent
              valuation — will test it whether we name it here or not. Naming
              it here first is the honest version.
            </p>
          </div>
          <div className="edu-table-wrap">
            <table className="edu-table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Criterion</th>
                  <th scope="col">What &ldquo;ready&rdquo; looks like</th>
                  <th scope="col">Why it is there</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <th scope="row">Profitable</th>
                  <td>
                    The company makes money — not in one exceptional year, but
                    as its normal condition
                  </td>
                  <td>
                    A sale to an ESOP is usually financed over time and paid
                    from the company&rsquo;s future earnings. A company that
                    does not reliably earn cannot reliably pay — for the
                    purchase, or for anything else the plan will owe later.
                  </td>
                </tr>
                <tr>
                  <td>2</td>
                  <th scope="row">20 or more verifiable U.S. employees</th>
                  <td>
                    At least 20 employees in the United States —
                    &ldquo;verifiable&rdquo; means employees you can count and
                    document
                  </td>
                  <td>
                    An ESOP carries real fixed costs — an independent trustee,
                    an annual independent valuation, legal and administration
                    work — that barely shrink for a smaller company. Below a
                    certain headcount, the same benefit costs too much per
                    person for the maths to be kind.
                  </td>
                </tr>
                <tr>
                  <td>3</td>
                  <th scope="row">$3M or more in revenue</th>
                  <td>Annual revenue of $3 million or above</td>
                  <td>
                    Revenue is the scale test that sits underneath the profit
                    test: it is the first indication the company is large
                    enough for a financed purchase and a retirement plan of
                    this weight.
                  </td>
                </tr>
                <tr>
                  <td>4</td>
                  <th scope="row">Leadership beyond the owner</th>
                  <td>
                    People other than you already run meaningful parts of the
                    company — sales, operations, finance — or credibly could
                  </td>
                  <td>
                    An ESOP changes who <em>owns</em> the company. It does not
                    supply someone to <em>run</em> it. If everything still
                    runs through you, the company is not ready until that
                    changes — and this is the gap owners most often
                    underestimate.
                  </td>
                </tr>
                <tr>
                  <td>5</td>
                  <th scope="row">Clean financials</th>
                  <td>
                    Financial records that a reviewer, a valuer, and a lender
                    can actually work from — consistent, complete, and able to
                    answer questions
                  </td>
                  <td>
                    Every number in a transaction gets tested: the valuation,
                    the lender&rsquo;s decision, the Quality of Earnings
                    review that sets the profit figure. Records that cannot
                    support those questions do not make a company bad. They
                    make it not yet ready, and they are usually fixable.
                  </td>
                </tr>
                <tr>
                  <td>6</td>
                  <th scope="row">A timeline you can name</th>
                  <td>
                    You can say, at least roughly, when you would want a
                    transition to happen
                  </td>
                  <td>
                    Readiness is partly about the calendar. Work on leadership
                    and financial records takes time, and a named timeline is
                    what turns &ldquo;someday&rdquo; into a sequence you can
                    actually prepare for.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="edu-body">
            <p>
              <strong>
                Then there is the line that decides the route, not the
                readiness:
              </strong>{" "}
              if your company&rsquo;s QofE-normalised TTM EBITDA is{" "}
              <strong>$3 million or more</strong>, you are in the range
              Forhemit&rsquo;s Managed route is built for. Below $3 million in
              EBITDA, you may still pass every readiness criterion above — and
              the route that fits is <strong>Self Guided</strong>, not Managed.
              That is a routing line, not a quality line. Block 7 explains both
              routes after you have tested yourself.
            </p>
          </div>
        </div>
      </section>

      {/* ── Block 3 — Myth → Reality ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <h2 className="edu-h3">Myth → Reality</h2>
          <div className="edu-callout">
            <p>
              <strong>
                MYTH: <s>&ldquo;Any company can do an ESOP.&rdquo;</s>
              </strong>
            </p>
            <p>
              <strong>REALITY:</strong> Any company can <em>ask</em> about an
              ESOP. Not every company can support one — yet. An ESOP is a
              regulated retirement plan that buys the company with financed
              money and owes its members for decades. A company that is too
              small for the fixed costs, not reliably profitable, or unable to
              run without its owner is not being excluded by anyone&rsquo;s
              preference. The structure itself does not fit — until the things
              that do not fit are fixed, which for most companies they can be.
              &ldquo;Not yet&rdquo; is a work list, not a closed door.
            </p>
          </div>
        </div>
      </section>

      {/* ── Block 4 — Worked example: a company that passes ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <h2 className="edu-h3">Worked example: a company that passes</h2>
          <div className="edu-callout">
            <span className="edu-badge">Fictional</span>
            <p>
              <strong>Meridian Fabrication (fictional)</strong> — $18M
              revenue, $3.6M EBITDA, 64 employees, founder age 62 — has run
              through every lesson in this section, and it passes this screen:
            </p>
            <p>
              <strong>Profitable?</strong> Yes — profitability is its normal
              condition, and its $3.6M EBITDA is the figure its route is
              measured against.
            </p>
            <p>
              <strong>20+ verifiable U.S. employees?</strong> Yes — 64
              employees.
            </p>
            <p>
              <strong>$3M+ revenue?</strong> Yes — $18M, well clear of the
              line. Notice that Meridian is not borderline on any of these;
              borderline is exactly what the self-check in Block 6 is for.
            </p>
            <p>
              <strong>Leadership beyond the owner?</strong> In the fiction,
              yes — Meridian&rsquo;s founder has a leadership team under him
              rather than carrying every function personally. That is a story
              detail, not evidence: the screen is checking whether{" "}
              <em>your</em> company can run beyond its owner.
            </p>
            <p>
              <strong>Clean financials?</strong> In the fiction, yes —
              Meridian keeps clean statements a reviewer, a valuer, and a
              lender can work from. Again, a story detail: the screen is
              checking whether <em>your</em> records can support that review.
            </p>
            <p>
              <strong>A timeline the owner can name?</strong> Yes — a founder
              planning at 62 has a transition in view, not a sudden exit.
            </p>
            <p>
              <strong>Route:</strong> with QofE-normalised TTM EBITDA of
              $3.6M, Meridian sits above the $3M Managed floor — in the lowest
              Managed tier. If Meridian chose the Managed route, the published
              fee for that tier is $75,000, paid by the operating company in
              gate-tied milestones — never from the seller&rsquo;s proceeds.
              Meridian does not need that detail to pass the screen; it is here
              so &ldquo;Managed-fit&rdquo; in Block 7 is a real route with a
              real, published shape, not a label.
            </p>
          </div>
        </div>
      </section>

      {/* ── Block 5 — The contrasting case: a company that does not pass — yet ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <div className="edu-body">
            <h2 className="edu-h3">
              The contrasting case: a company that does not pass — yet
            </h2>
            <p>
              <strong>Northline Cabinet Works (fictional)</strong> — a
              14-person custom cabinetry company, $2.4M in revenue, profitable
              in some years and flat in others. Its owner is its lead
              salesperson, its estimator, and the person customers ask for by
              name. Its records live in a mix of accounting software,
              spreadsheets, and a year-end box handed to its accountant.
            </p>
            <p>Northline does not pass this screen today:</p>
            <ul>
              <li>
                <strong>Employees:</strong> 14 — below the 20-employee line,
                so the fixed costs of an ESOP would fall on too few people.
              </li>
              <li>
                <strong>Revenue:</strong> $2.4M — below the $3M line.
              </li>
              <li>
                <strong>Profitable:</strong> sometimes — and
                &ldquo;sometimes&rdquo; is the problem, because a financed
                purchase is paid from future earnings that need to be reliable,
                not occasional.
              </li>
              <li>
                <strong>Leadership beyond the owner:</strong> not yet — if the
                owner stepped back tomorrow, sales and estimating would step
                back with them.
              </li>
              <li>
                <strong>Clean financials:</strong> not yet — no reviewer could
                set a dependable profit figure from records kept this way,
                however honest the owner keeping them is.
              </li>
            </ul>
            <p>
              None of that makes Northline a bad company. Fourteen people do
              skilled work there, customers trust it, and the owner built
              something real. It makes Northline a company with a{" "}
              <strong>work list, in this order</strong>: first, get the
              financial records into a state a reviewer can work from, because
              every other judgement depends on trustworthy numbers; then build
              leadership depth so the company can run beyond its owner; growth
              in revenue and headcount comes after those two, not before. A
              company that does that work can come back to this screen and get
              a different answer. Owners in Northline&rsquo;s position also
              still have other succession options entirely — an ESOP is one
              path, not the only respectable one, and this section&rsquo;s
              comparison lessons exist to say so honestly.
            </p>
          </div>
        </div>
      </section>

      {/* ── Block 6 — Test your own company: the self-check checklist ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <div className="edu-body">
            <h2 className="edu-h3">
              Test your own company: the self-check checklist
            </h2>
            <p>
              <strong>Before you start, one honest sentence:</strong> this
              checklist sorts a conversation. It does not verify anything, it
              is not Forhemit&rsquo;s assessment, and ticking every box does
              not guarantee a transaction — an independent valuation, a
              trustee, and a lender will each apply their own tests later. What
              it does guarantee is that you will know which conversation is
              yours.
            </p>
            <p>
              Answer each statement honestly — &ldquo;not yet&rdquo; is a
              useful answer, not a failing one:
            </p>
          </div>
          <div className="edu-selfcheck">
            <div className="edu-selfcheck-row">
              <p className="edu-selfcheck-stmt">
                <strong>1. Profit:</strong> Our company is profitable as its
                normal condition — not just in one unusually good year.
              </p>
              <span className="edu-selfcheck-opts">True / Not yet</span>
            </div>
            <div className="edu-selfcheck-row">
              <p className="edu-selfcheck-stmt">
                <strong>2. People:</strong> We have 20 or more verifiable U.S.
                employees — employees we can count and document.
              </p>
              <span className="edu-selfcheck-opts">True / Not yet</span>
            </div>
            <div className="edu-selfcheck-row">
              <p className="edu-selfcheck-stmt">
                <strong>3. Scale:</strong> Our annual revenue is $3 million or
                more.
              </p>
              <span className="edu-selfcheck-opts">True / Not yet</span>
            </div>
            <div className="edu-selfcheck-row">
              <p className="edu-selfcheck-stmt">
                <strong>4. Leadership:</strong> People other than the owner
                already run meaningful parts of this company — or credibly
                could, with a plan.
              </p>
              <span className="edu-selfcheck-opts">True / Not yet</span>
            </div>
            <div className="edu-selfcheck-row">
              <p className="edu-selfcheck-stmt">
                <strong>5. Records:</strong> Our financial records are
                consistent and complete enough that an outside reviewer,
                valuer, or lender could work from them.
              </p>
              <span className="edu-selfcheck-opts">True / Not yet</span>
            </div>
            <div className="edu-selfcheck-row">
              <p className="edu-selfcheck-stmt">
                <strong>6. Timeline:</strong> I can name, at least roughly,
                when I would want a transition to happen.
              </p>
              <span className="edu-selfcheck-opts">True / Not yet</span>
            </div>
            <div className="edu-selfcheck-row">
              <p className="edu-selfcheck-stmt">
                <strong>7. Route line:</strong> Our EBITDA — earnings before
                interest, taxes, depreciation, and amortisation, over the last
                twelve months — is $3 million or more.
              </p>
              <span className="edu-selfcheck-opts">True / Not yet</span>
            </div>
          </div>
          <div className="edu-body">
            <p>
              <em>
                If you do not know your answer to statement 7, that is
                information too: mark it &ldquo;not yet.&rdquo; Knowing your
                normalised profit figure is part of being ready, and finding
                it out is a reasonable first task.
              </em>
            </p>
          </div>
        </div>
      </section>

      {/* ── Block 7 — Your three routes: read the one that matches ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <div className="edu-body">
            <h2 className="edu-h3">
              Your three routes: read the one that matches
            </h2>
            <p>
              <strong>How to read your answers:</strong> look at statements
              1–6 first. Then look at statement 7.
            </p>
          </div>

          <div className="edu-route">
            <div className="edu-body">
              <h3 className="edu-h3">Route 1 — Managed-fit</h3>
              <p>
                <em>
                  You answered &ldquo;true&rdquo; to statements 1–6, and
                  &ldquo;true&rdquo; to statement 7.
                </em>
              </p>
              <p>
                Your company passes the screen and sits at or above the $3M
                EBITDA line the Managed route is built for. Managed is
                Forhemit&rsquo;s coordinated route: the transition is run as
                one gated process, on a published timeline of 120 days from
                Documents-Ready — the point at which your document set is
                complete, not from a first phone call. The Managed fee is
                published and tiered by QofE-normalised TTM EBITDA — $75,000
                below $5M, $100,000 from $5–10M, $125,000 from $10–15M — paid
                by the operating company in milestones tied to gates, never
                from the seller&rsquo;s proceeds.{" "}
                <strong>What this route does not mean:</strong> that a deal is
                certain. Valuation, trustee review, and lending each have
                their own tests ahead. It means the Managed conversation is
                the right next conversation for a company shaped like yours.
              </p>
            </div>
          </div>

          <div className="edu-route">
            <div className="edu-body">
              <h3 className="edu-h3">Route 2 — Self Guided-fit</h3>
              <p>
                <em>
                  You answered &ldquo;true&rdquo; to statements 1–6, and
                  &ldquo;not yet&rdquo; to statement 7.
                </em>
              </p>
              <p>
                Your company passes the readiness screen. It is profitable, big
                enough, documented, and able to run beyond you — it is simply
                below the $3M EBITDA line for the Managed route. That is what
                the Self Guided Transition Service exists for: the same
                destination, worked through at your pace with the structure and
                materials provided, for a published one-time fee of $3,000 —
                which is credited toward Managed if you later move up to it.
                Do not read this route as the screen rejecting you. Read it as
                the screen doing its second job: matching the weight of the
                process to the size of the company, so a smaller company is not
                carrying a process built for a larger one.
              </p>
            </div>
          </div>

          <div className="edu-route">
            <div className="edu-body">
              <h3 className="edu-h3">
                Route 3 — Not yet — and here is what to fix first
              </h3>
              <p>
                <em>
                  You answered &ldquo;not yet&rdquo; to any of statements 1–6.
                </em>
              </p>
              <p>
                Then the honest answer today is not yet — whatever statement 7
                says. An EBITDA above $3M does not cure records a lender cannot
                use, and 64 employees do not cure a company that cannot run
                without its owner.{" "}
                <strong>
                  Fix things in this order, and fix the first one before
                  spending money on the rest:
                </strong>
              </p>
              <ul>
                <li>
                  <strong>
                    If statement 5 (records) was &ldquo;not yet&rdquo; — fix
                    that first.
                  </strong>{" "}
                  Every other judgement in a transaction depends on numbers
                  other people can trust. Consistent, complete financial
                  records are the cheapest readiness work there is and the
                  unlock for everything else.
                </li>
                <li>
                  <strong>Next, statement 4 (leadership).</strong> Build the
                  bench: hand real functions — sales, operations, finance — to
                  named people, while you are still there to support them.
                  This takes the longest of anything on this list, which is
                  why it cannot be left until last.
                </li>
                <li>
                  <strong>
                    Then statements 1–3 (profit, people, scale).
                  </strong>{" "}
                  Reliable profitability, headcount, and revenue grow together
                  and take time; they are a direction of travel, not a form to
                  fill in.
                </li>
                <li>
                  <strong>
                    Statement 6 (timeline) runs underneath all of it.
                  </strong>{" "}
                  Naming when you want this to happen is what turns the list
                  above from worries into a sequence.
                </li>
              </ul>
              <p>
                When the statement you fixed has genuinely changed, come back
                and take the checklist again. The screen will still be here, it
                will still be free, and a changed answer is the whole point of
                publishing it. And if, while doing this work, you conclude a
                different succession path suits your company better — that is
                a good outcome from an honest screen, not a failed one.
              </p>
              <p>
                <em>A note on other people&rsquo;s screens:</em> if you
                arrived here from elsewhere on this site, you may meet other
                fit checklists — owners following the transition path meet one
                there, and brokers have a screening tool of their own for the
                deals they bring. Those belong to those jobs. This page is the
                educational screen, and it is the one whose reasoning is
                published in full.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Block 8 — Check yourself ── */}
      <section className="ink-light ink-section-pad">
        <div className="ink-wrap">
          <h2 className="edu-h3">Check yourself</h2>
          <div className="edu-check-list">
            <div className="edu-check-item">
              <p className="edu-check-q">
                1. A company passes statements 1–6 but its EBITDA is $1.8M.
                Which route fits, and why is that not a rejection?
              </p>
              <p className="edu-check-a">
                <em>
                  Answer: Self Guided. It has passed the readiness screen; it
                  is below the $3M EBITDA Managed floor, so the lighter route
                  matches its size — and its $3,000 fee is credited toward
                  Managed if it later moves up.
                </em>
              </p>
            </div>
            <div className="edu-check-item">
              <p className="edu-check-q">
                2. A company has $4M EBITDA but its owner is its only
                salesperson and its records cannot support a review. Is it
                Managed-ready?
              </p>
              <p className="edu-check-a">
                <em>
                  Answer: Not yet. Statement 7 alone never routes a company to
                  Managed. Leadership and records (statements 4 and 5) come
                  first — records first of all — because valuation and lending
                  both depend on them.
                </em>
              </p>
            </div>
            <div className="edu-check-item">
              <p className="edu-check-q">
                3. Why does the screen include a headcount line at all — why
                not judge every company purely on profit?
              </p>
              <p className="edu-check-a">
                <em>
                  Answer: Because an ESOP&rsquo;s fixed costs — trustee,
                  annual valuation, legal and administration — barely shrink
                  for a smaller company. Below roughly the ruled 20-employee
                  line, those costs fall on too few people for the benefit to
                  be worth its price.
                </em>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Block 9 — Next step (single, soft) ── */}
      <section className="edu-next">
        <div className="ink-wrap">
          <h2>Next step</h2>
          <p>
            You have sorted your company. The natural next question is how
            this route compares with the other employee-ownership forms — and
            why the financing works the way it does:
          </p>
          <Link className="edu-next-link" href="/education/esop-vs-coops">
            read ESOP vs other co-ops →
          </Link>
        </div>
      </section>

      {/* ── Sources + disclaimer ── */}
      <section className="edu-sources">
        <div className="ink-wrap">
          <h2>Sources</h2>
          <ul>
            <li>
              IRC §4975(e)(7) — the statutory definition of an ESOP this
              curriculum is built on (covered in full in Lesson 1.1).
            </li>
            <li>
              ERISA fiduciary framework — the basis for the independent trustee
              and independent valuation referenced in Blocks 2 and 6.
            </li>
            <li>
              Forhemit&rsquo;s ruled screen, Managed tiers, and Self Guided
              terms — CANONICAL PACK — Forhemit Education Phase A (v1,
              2026-12-01); fee rulings 2026-11-22. The screen and fees on this
              page are Forhemit&rsquo;s published terms, stated as such — they
              are not industry standards, and other firms set their own.
            </li>
            <li>
              Feasibility practice generally (why screens test profitability,
              leadership depth, and record quality) — NCEO education materials
              and ESOP feasibility literature, as surveyed in this
              lesson&rsquo;s research file. No industry statistic is stated on
              this page.
            </li>
          </ul>
          <p>
            This lesson is education, not tax, legal, or financial advice, and
            not an eligibility determination. Whether an ESOP fits a specific
            company depends on facts this page cannot see. Talk to your own
            CPA, attorney, and advisors about your situation — and expect any
            route you take to involve independent valuation, trustee, and
            lender review, none of which Forhemit performs: Forhemit
            coordinates transitions; it does not value companies, lend, do due
            diligence, or give legal advice. Forhemit PBC was founded in 2026.
            We are new, and we say so.
          </p>
        </div>
      </section>
    </div>
  );
}
