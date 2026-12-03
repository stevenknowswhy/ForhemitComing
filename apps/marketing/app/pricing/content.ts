import type { PageDefinition } from "@forhemit/shared/modules";

/**
 * The pricing page (Group A port, D126): copy carries over VERBATIM
 * from the approved final draft
 * (~/workspace/forhemit-pricing-redesign/PRICING-saas-redesign-2026-12-02.html),
 * with later rulings applied where they supersede the draft:
 * - Managed reads "From $75,000" (fixed in writing at signing); the
 *   tier boundaries are under $5M / $5M to under $10M / $10M and above.
 * - The proof cluster sits BELOW the pricing cards (offer-first).
 * - The no-close failsafe is stated in full with its exceptions.
 * - CONFLICT FLAGGED: the draft's pivot panel said "valuation work"
 *   may transfer to a traditional sale. The later ruling is explicit
 *   that the ESOP trustee's valuation does NOT transfer, so the pivot
 *   copy below names what transfers (quality-of-earnings report,
 *   financial cleanup, lender package, organised documents) and states
 *   the valuation exception in words.
 * - The four steps "How it works" (D127) sit above the plans, per the
 *   moved-sections record.
 * - The condensed "New firm. Built for speed." block (pricing ruling
 *   N2(a), 2026-11-22) sits last, after the evidence and safeguards.
 * - The California §1042 deferral claim appears nowhere (gate G8).
 */
export const pricingContent: PageDefinition = {
  modules: [
    {
      id: "hero",
      type: "hero",
      props: {
        image: { src: "/images/home/factory.jpg", alt: "" },
        headline:
          "Two ways to sell your company to your employees. One fixed fee, in writing.",
        subline:
          "One roadmap, two levels of help. Run the transition yourself with everything laid out for you, or hand it to a lead who runs it end to end. Either way, the whole price is published and fixed in writing before you pay anything.",
      },
    },
    {
      id: "how-it-works",
      type: "steps",
      props: {
        eyebrow: "How it works",
        heading: "Four steps. Four months.",
        steps: [
          {
            label: "01",
            title: "2-Minute Check",
            body: "Answer a few questions and see whether your business fits — anonymously, in your browser.",
          },
          {
            label: "02",
            title: "Company Fit",
            body: "A deeper look, together. Revenue, people, and readiness — and a straight answer either way.",
          },
          {
            label: "03",
            title: "Application",
            body: "Formal application and approval. Only now does any real information change hands.",
          },
          {
            label: "04",
            title: "120-day transition",
            body: "Documents, financing, and the ESOP itself — four gates, each verified, closing on day 120.",
          },
        ],
      },
    },
    {
      id: "plans",
      type: "plans",
      props: {
        eyebrow: "Pricing",
        heading: "Two ways to sell your company to your employees",
        plans: [
          {
            name: "Self Guided",
            tagline: "You run it. We give you the complete system.",
            price: "$3,000",
            priceNote:
              "One fixed payment — no tiers, no milestones. The $3,000 is our fee only: your transition also needs independent professionals — ESOP counsel, an appraiser, a trustee — and their fees are separate, paid by you directly.",
            notes: [
              {
                label: "Why $3,000?",
                text: "Everything except the person running it. A Managed engagement costs more because a dedicated lead runs the 120-Day Roadmap with you.",
              },
              {
                label: "Money-back guarantee:",
                text: "full refund before your roadmap is delivered, and for 14 days after.",
              },
              {
                label: "Upgrade credit:",
                text: "start Managed within 12 months and the full $3,000 is credited toward your Managed fee.",
              },
            ],
            includesHeading: "What's included",
            includes: [
              "Your 120-Day Roadmap — built from your answers & documents",
              "Preferred Partners — vetted ESOP professionals, introduced at the right stage",
              "Financing Help — your package brought to lender standard",
              "Document Storage & Organization — checklist-first vault for every document",
              "Closing Services — the closing run as a coordinated checklist",
            ],
            cta: { label: "Start Self Guided — $3,000", href: "/contact" },
            footnote:
              "Partner fees are separate — paid by you directly, only after a written estimate you approve.",
          },
          {
            name: "Managed",
            tagline: "We run it. A dedicated lead keeps the whole sequence in order.",
            price: "From $75,000",
            priceNote:
              "Your tier is priced off your EBITDA and fixed at signing. Independent professional fees are separate.",
            tiers: [
              { label: "EBITDA under $5M", price: "$75,000" },
              { label: "EBITDA $5M to under $10M", price: "$100,000" },
              { label: "EBITDA $10M and above", price: "$125,000" },
            ],
            notes: [
              {
                label: "Why Managed?",
                text: "Your dedicated lead handles scheduling, document follow-ups, professional coordination and milestone tracking. You retain control of every decision without having to manage the entire transaction yourself.",
              },
              {
                label: "Milestone protection:",
                text: "If the process stops at a gate, or we decline to continue, your engagement retainer is refunded. Fees earned at completed gates are not refunded. No further Forhemit fees are due after a stop.",
              },
            ],
            includesHeading: "Everything in Self Guided, plus:",
            includes: [
              "A dedicated lead — runs the 120-Day Roadmap with you",
              "We do the running — scheduling, chasing, coordinating",
              "Sequence kept in order — roadmap, partners, financing, and closing",
              "Fixed at signing — never depends on the valuation",
            ],
            cta: { label: "Schedule an introductory call", href: "/contact" },
            footnote:
              "Discuss your company's ESOP suitability. Partner fees are separate — paid by you directly, only after a written estimate you approve.",
            link: { label: "See all payment rules", href: "#failsafe" },
          },
        ],
      },
    },
    {
      id: "tier-key",
      type: "dataTable",
      spacing: "none",
      props: {
        heading: "How your tier is set",
        lede: "Priced off your company's last 12 months of earnings, adjusted the way a buyer's accountant would adjust them — agreed in writing before work begins, and paid in milestones at the roadmap's gates.",
        columns: ["EBITDA", "Managed fee"],
        rows: [
          ["EBITDA under $5 million", "$75,000"],
          ["EBITDA $5 million to under $10 million", "$100,000"],
          ["EBITDA $10 million and above", "$125,000"],
        ],
        note: "The appraiser is independent, engaged by the trustee.",
        paragraphs: [
          "Start with Self Guided and the full $3,000 is credited toward Managed if you start within 12 months.",
          "Stewardship after closing: Managed clients pay an Annual Stewardship Fee of 2.5% of EBITDA for 12–24 months. The annual stewardship check-in is $2,500, credited in full toward the first-year fee on a Managed upgrade within 12 months.",
        ],
      },
    },
    {
      id: "details",
      type: "pricingTabs",
      props: {
        eyebrow: "Details",
        heading: "The details, in the open",
        defaultTabId: "failsafe",
        tabs: [
          {
            id: "failsafe",
            label: "If it doesn't close",
            heading: "What if it doesn't close?",
            lede: "Then it stops — and so do the payments. A milestone you don't cross is a payment you never make.",
            milestones: [
              {
                label: "1",
                title: "Engagement retainer",
                body: "Paid at signing.",
              },
              {
                label: "2",
                title: "Gate 1 fee",
                body: "Due only when the independent trustee issues the valuation adequacy letter.",
              },
              {
                label: "3",
                title: "Gate 2 fee",
                body: "Due only when the lender issues its commitment.",
              },
              {
                label: "4",
                title: "Success balance",
                body: "The largest part — paid only at an actual closing.",
              },
            ],
            rules: [
              {
                marker: "✓",
                title: "Stops at a gate, or we decline to continue?",
                body: "Your engagement retainer is refunded in full.",
              },
              {
                marker: "—",
                title: "You withdraw for other reasons?",
                body: "The retainer is retained.",
              },
              {
                marker: "✓",
                title: "No further Forhemit fees are due",
                body: "after the process stops.",
              },
              {
                marker: "—",
                title: "Fees already earned",
                body: "at completed gates are not refunded.",
              },
            ],
            paragraphs: [
              "The split for your tier is fixed in the written fee schedule at signing. The 120 days run from Documents-Ready — the point at which your document set is complete.",
              "Independent professional fees are separate, and remain governed by your agreements with those professionals.",
              "How traditional advisory bills: hourly consultants bill whether a deal closes or not. M&A brokers commonly charge a success fee — a percentage of your sale price at closing. Our structure gives you both protections: a fixed fee capped in writing, with an engagement retainer at signing, subsequent gate payments tied to verified third-party milestones, and the success balance payable only at closing.",
              "Paid as each gate clears. No milestone is due before its gate has cleared. The largest payment — the success balance — happens only at an actual closing. If the process stops, the payments stop with it.",
              "You can keep a traditional sale open, too. You don't have to choose today. You can run the employee-ownership path with us while still pursuing a traditional sale. Your quality-of-earnings report, financial cleanup, lender package and organised documents largely transfer to a traditional sale. The ESOP trustee's valuation does not transfer — it is a statutory deliverable prepared for the trustee. If you pivot, the retainer is kept — what you keep is the work.",
            ],
          },
          {
            id: "fee-picture",
            label: "Full fee picture",
            heading: "What a traditional sale charges — and what an ESOP charges",
            lede: "Every sale has professional fees. Here is the typical list on each path, side by side — categories, not quotes, so you can see the shape of each before anyone gives you a number.",
            feeColumns: [
              {
                title: "A traditional sale",
                intro: "Selling to an outside buyer, a competitor, or private equity.",
                items: [
                  { label: "Investment banker / broker success fee", tag: "% of price" },
                  { label: "Banker retainer & expenses" },
                  { label: "Sell-side M&A attorney", tag: "Common to both" },
                  {
                    label: "Sell-side Quality of Earnings",
                    tag: "Common to both",
                    tip: "Quality of Earnings (QoE): an independent accountant’s report verifying that your reported earnings are real and repeatable.",
                  },
                  { label: "Accounting & tax structuring", tag: "Common to both" },
                  { label: "Valuation / fairness opinion", tag: "Common to both" },
                  { label: "Buyer due diligence & data room costs", tag: "Common to both" },
                  { label: "Escrow agent" },
                  {
                    label: "Representations & warranties insurance",
                    tip: "Insurance that covers the seller’s promises about the business if a claim arises after the sale.",
                  },
                  {
                    label: "D&O tail insurance",
                    tip: "Directors and officers insurance that keeps covering past leadership for a period after the sale closes.",
                  },
                  { label: "Post-sale wealth & estate planning", tag: "Common to both" },
                ],
              },
              {
                title: "An employee-ownership sale (ESOP)",
                intro:
                  "Selling to your employees through a trust, with Forhemit running the sequence.",
                items: [
                  { label: "Forhemit Managed fee", tag: "Fixed, by tier" },
                  { label: "ESOP feasibility study" },
                  {
                    label: "ESOP / ERISA counsel",
                    tip: "Lawyers who specialise in ESOPs and ERISA, the federal law that governs employee benefit plans.",
                  },
                  { label: "Independent trustee (and the trustee's counsel)" },
                  { label: "Independent valuation — the appraiser", tag: "Common to both" },
                  {
                    label: "Quality of Earnings",
                    tag: "Common to both",
                    tip: "Quality of Earnings (QoE): an independent accountant’s report verifying that your reported earnings are real and repeatable.",
                  },
                  { label: "Your own attorney & tax advisor", tag: "Common to both" },
                  { label: "Lender / SBA financing fees" },
                  {
                    label: "Annual valuation & plan administration (ongoing, after closing)",
                  },
                ],
              },
            ],
            paragraphs: [
              "If you change direction mid-way: both paths may require similar professional work. Some documents and analyses may be reusable if you change direction, depending on their scope, timing and the requirements of the professionals involved. The ESOP trustee's valuation does not transfer.",
              "The real difference is at the top of each list: a traditional sale's largest fee is usually a percentage of your price, paid to the banker who sells your company. The ESOP path replaces that with a fixed fee, agreed in writing before work begins.",
            ],
          },
          {
            id: "compare",
            label: "Compare plans",
            heading: "Who does what?",
            lede: "Same destination, same 120-Day Roadmap. The difference is whose calendar the work lives on — yours, or ours.",
            compareColumns: ["The work", "Self Guided — $3,000", "Managed — From $75,000"],
            compareRows: [
              {
                label: "Running the 120-Day Roadmap, day to day",
                selfGuided: "You drive, using the roadmap",
                managed: "Your dedicated lead drives",
              },
              {
                label: "Scheduling & follow-ups",
                selfGuided: "You book and chase",
                managed: "We schedule and chase for you",
              },
              {
                label: "Chasing documents & partners",
                selfGuided: "You follow up with each party",
                managed: "We follow up to keep things moving",
              },
              {
                label: "Keeping the roadmap & gates in order",
                selfGuided: "You track the checklist and gates",
                managed: "We keep the sequence in order",
              },
              {
                label: "Documents & the vault",
                selfGuided: "You file and organise in the checklist-first vault",
                managed: "Your lead manages the vault with you",
              },
              {
                label: "Decisions, approvals & signatures",
                selfGuided: "Always you — on both plans, you decide and sign",
                managed: "Always you — on both plans, you decide and sign",
              },
              {
                label: "Coordinating the professionals",
                selfGuided: "We introduce them at the right stage — you coordinate them",
                managed: "We coordinate them, in sequence",
              },
              {
                label: "Financing package",
                selfGuided: "You bring it to lender standard, with our help",
                managed: "We bring it to lender standard with you",
              },
              {
                label: "Closing",
                selfGuided: "You run the coordinated closing checklist",
                managed: "We run the closing coordination",
              },
            ],
            paragraphs: [
              "Partner fees: independent professional fees are separate and paid directly by you, only after a written estimate you approve. Professionals are engaged by the appropriate parties, including the independent trustee where applicable.",
              "No blind commitments: you review and approve each partner's written scope and fee estimate directly before engaging them. Fixed means fixed: your tier and fee are fixed in writing at signing. They do not move with the valuation.",
            ],
          },
        ],
      },
    },
    {
      id: "evidence",
      type: "prose",
      background: "band",
      props: {
        eyebrow: "The evidence",
        heading: "Proof, not promises",
        lede: "New firm, established path: 6,411 companies have done this — the numbers are published, and they describe ESOP companies generally, not Forhemit clients.",
        image: { src: "/images/home/factory.jpg", alt: "Inside a working factory" },
      },
    },
    {
      id: "evidence-names",
      type: "namesGrid",
      background: "band",
      spacing: "none",
      props: {
        heading:
          "Join the thousands of companies who have empowered their employees' economic future.",
        caption:
          "Examples of majority employee-owned companies from NCEO's Employee Ownership 150 — e.g., Publix Super Markets (260,000 employees), W.L. Gore (maker of Gore-Tex). These are examples of employee ownership, not Forhemit clients or endorsements.",
        names: [
          "Publix Super Markets",
          "WinCo Foods",
          "HDR, Inc.",
          "Burns & McDonnell",
          "W.L. Gore & Associates",
          "Scheels All Sports",
          "Davey Tree Expert",
          "King Arthur Baking",
          "Schreiber Foods",
          "Harps Food Stores",
          "KeHE Distributors",
          "Houchens Industries",
          "Amsted Industries",
          "Black & Veatch",
          "McCarthy Holdings",
          "Austin Industries",
          "Gensler",
          "Parsons",
          "HNTB",
          "CDM Smith",
          "Terracon",
          "PCL Construction",
          "Great Lakes Cheese",
          "Brookshire Grocery",
        ],
      },
    },
    {
      id: "evidence-stats",
      type: "statsRow",
      background: "band",
      spacing: "none",
      props: {
        stats: [
          {
            value: "6,609",
            label: "ESOPs in the United States, in the most recent federal data",
          },
          {
            value: "6,411",
            label: "companies have done this — most of them private, like yours",
          },
          { value: "15.1M", label: "ESOP participants nationwide" },
          { value: "Over $2.1T", label: "held in ESOP plan assets" },
        ],
        note: "National ESOP statistics — 2023 U.S. Department of Labor Form 5500 data. Sources and methodology: the notes & disclosures below.",
      },
    },
    {
      id: "evidence-claims",
      type: "prose",
      background: "band",
      spacing: "none",
      props: {
        thoughts: [
          {
            lead: "2.3–2.4% faster growth",
            body: "After setting up an ESOP, companies grew sales, employment, and sales per employee 2.3–2.4% per year faster than would have been expected without one. Compounded over 10 years, that is roughly a quarter larger.",
          },
          {
            lead: "Almost 3× the retirement assets",
            body: "ESOP participants had almost three times the retirement assets of workers in comparable non-ESOP companies — and earned 5–12% more in wages.",
          },
          {
            lead: "More likely to still be here",
            body: "In the same Rutgers research, ESOP companies survived at markedly higher rates than their matched non-ESOP peers — ownership is a resilience strategy, not just an exit.",
          },
        ],
      },
    },
    {
      id: "cpa-strip",
      type: "prose",
      props: {
        eyebrow: "Bring your advisors",
        heading: "Reviewing this with your CPA or attorney? Bring them.",
        paragraphs: [
          "Before the call we'll send the fee memo, the partner-fee checklist, and the source list.",
        ],
        link: { label: "Email me the fee memo pack", href: "/contact" },
      },
    },
    {
      id: "new-firm",
      type: "prose",
      props: {
        heading: "New firm. Built for speed.",
        paragraphs: [
          "Forhemit was founded in 2026. We are new, and we say so. A traditional transition can take 9 to 18 months; ours is built so nothing waits weeks for a signature. Our roadmap runs 120 days from Documents-Ready. The company is new — the trustee, attorneys, and CPAs on your deal are vetted specialists. You stay in control.",
        ],
      },
    },
    {
      id: "closing",
      type: "closingPanel",
      props: {
        eyebrow: "Get in touch",
        heading: "Two ways to run it. One fixed fee, in writing.",
        body: "Run it yourself? Self Guided. Want a lead to run it? Managed. One conversation, with the whole price already on the table.",
        cta: { label: "Schedule an introductory call", href: "/contact" },
        microcopy:
          "Discuss your company's ESOP suitability. Self Guided: full refund before roadmap delivery and for 14 days after. Managed: retainer refunded if a gate stops or we decline.",
        image: { src: "/images/home/hero.jpg", alt: "" },
      },
    },
    {
      id: "notes",
      type: "disclosureList",
      props: {
        eyebrow: "Notes",
        heading: "Notes & disclosures",
        notes: [
          "The statistics on this page are national ESOP results, not Forhemit client results. Sources: National Center for Employee Ownership (NCEO), Employee Ownership by the Numbers — 6,609 ESOPs at 6,411 companies, 15.1 million participants, over $2.1 trillion in assets (2023 Department of Labor Form 5500 data, the most recent available); Rutgers University study of closely held ESOP companies (Kruse & Blasi, 2000); Washington State study of ESOP participants (1997), both via NCEO.",
          "Self Guided and Managed are Forhemit's fees for its own work only. Independent professional fees are not included in either price, and are paid directly by you only after a written estimate you approve.",
          "The companies named on this page are examples of majority employee-owned companies from NCEO's Employee Ownership 150. They are not Forhemit clients, and their naming is not an endorsement.",
          "Your Managed tier is priced off your company's EBITDA — earnings before interest, taxes, depreciation and amortisation, adjusted as a buyer's accountant would adjust them — and is fixed in the written fee schedule at signing. It does not change with the valuation.",
          "The milestone split for your tier is fixed in the written fee schedule at signing. The Annual Stewardship Fee, where it applies, is a separate post-closing service and is not included in the Managed fee.",
        ],
      },
    },
  ],
};
