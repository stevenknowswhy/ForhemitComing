import type { PageDefinition } from "@forhemit/shared/modules";

/**
 * The pricing page (redesign):
 * - Leads with economic anchoring ("Sell to your employees. Keep the M&A fee.")
 *   and dual Hero CTAs above the fold.
 * - Elevated executive pricing cards with audience fit, inline EBITDA tiers,
 *   CTAs above the feature list, and upfront partner/stewardship transparency.
 * - Interactive FeeEstimator backed by the 20/15/15/50 milestone schedule.
 * - No California §1042 deferral claims (gate G8).
 * - Explicit valuation non-transfer exception when keeping a traditional sale open.
 * - Explicit NCEO non-client / non-endorsement disclosures (gate G5).
 */
export const pricingContent: PageDefinition = {
  modules: [
    {
      id: "hero",
      type: "hero",
      props: {
        variant: "editorial",
        eyebrow: "Fixed-Fee ESOP Pricing",
        image: { src: "/images/home/factory.jpg", alt: "" },
        headline: "Sell to your employees. Keep the M&A fee.",
        subline:
          "One 120-day roadmap, two ways to run it — Self Guided for $3,000 or Fully Managed from $75,000, locked in writing before you pay a dollar.",
        cta: { label: "Take the 2-Minute Fit Check", href: "/contact" },
        secondaryCta: { label: "Compare Plans", href: "#plans" },
      },
    },
    {
      id: "plans",
      type: "plans",
      background: "ground",
      props: {
        eyebrow: "Pricing",
        heading: "Two ways to run your employee-ownership transition",
        lede: "Same 120-Day Roadmap. Same vetted ESOP specialist network. Choose whether your team runs the sequence or a dedicated Forhemit lead executes it end to end.",
        plans: [
          {
            name: "Self Guided",
            audience: "Best for owners with internal CFO or controller support",
            tagline: "You run the sequence. We give you the complete system.",
            price: "$3,000",
            priceSublabel: "One-time fixed fee • No tiers, no milestones",
            priceNote:
              "Covers Forhemit's roadmap, vault, and partner introductions. Independent ESOP counsel, appraiser, and trustee fees are separate.",
            cta: { label: "Start Self Guided — $3,000", href: "/contact" },
            includesHeading: "What's included",
            includes: [
              "Your 120-Day Roadmap — sequenced from your answers and documents",
              "Vetted ESOP Partners — ERISA counsel, appraiser, and trustee introduced on cue",
              "Lender-Standard Packaging — your financial package brought to underwriting standard",
              "Checklist-First Document Vault — organized structure for every deal deliverable",
              "Closing Services — final closing run as a coordinated checklist",
            ],
            guarantee:
              "14-day money-back guarantee after roadmap delivery — plus 100% credited toward Custom or Managed if you move up within 12 months.",
          },
          {
            name: "Managed",
            highlighted: true,
            badge: "Most Popular",
            audience: "Best for owners focused on running the business full-time",
            tagline: "We run it. A dedicated deal lead keeps every milestone on schedule.",
            price: "From $75,000",
            priceSublabel: "Fixed at signing • 50% paid only at closing",
            tiers: [
              { label: "EBITDA under $5M", price: "$75,000" },
              { label: "EBITDA $5M to under $10M", price: "$100,000" },
              { label: "EBITDA $10M and above", price: "$125,000" },
            ],
            cta: { label: "Book a Confidential Suitability Call", href: "/contact" },
            secondaryLink: { label: "See milestone & refund rules", href: "#failsafe" },
            priceNote:
              "Priced off adjusted LTM EBITDA and capped in writing before work starts — never a percentage of your valuation.",
            includesHeading: "Everything in Self Guided, plus:",
            includes: [
              "Dedicated Deal Lead — runs the entire 120-Day Roadmap alongside you",
              "End-to-End Execution — we handle scheduling, partner follow-ups, and diligence chasing",
              "Gate & Lender Coordination — keeps trustee, appraiser, counsel, and bank aligned in order",
              "Executive Decision Control — you approve every choice without managing the calendar",
              "Milestone-Gated Protection — 20% retainer, 15% Gate 1, 15% Gate 2, and 50% only at closing",
            ],
            guarantee:
              "Milestone-gated protection: if we decline to continue, every fee you have paid is refunded in full. If the process stops at a gate, fees for gates already cleared are kept and everything else is refunded.",
          },
        ],
        transparencyItems: [
          {
            label: "Independent partner fees are separate",
            text: "Your transition requires independent professionals — ESOP/ERISA counsel, an independent appraiser, and an independent trustee. You approve each written scope and pay them directly.",
          },
          {
            label: "Post-closing Annual Stewardship",
            text: "Managed clients pay a separate post-closing Annual Stewardship Fee of 2.5% of EBITDA for 12–24 months. An annual stewardship check-in is $2,500, credited in full toward a Managed upgrade within 12 months.",
          },
        ],
      },
    },
    {
      id: "fee-estimator",
      type: "feeEstimator",
      background: "band",
      props: {
        eyebrow: "Fee & Gate Estimator",
        heading: "See your fixed fee, milestone gates, and M&A comparison",
        lede: "Adjust your company's last 12 months of adjusted EBITDA to preview your exact Managed tier, payment schedule, and illustrative advisory fee difference versus a traditional sale.",
        defaultEbitdaMillions: 5,
        disclaimer:
          "Illustrative estimate using a 4% middle-market M&A banker fee benchmark (typical deals run 3–5%+). Does not include independent ESOP professional fees (counsel, trustee, appraiser, QoE), which are paid directly on both paths.",
        calculatorLink: {
          label: "Open full ESOP cost calculator",
          href: "/free-tools/cost-calculator",
        },
        onePagerLink: {
          label: "View printable fee memo",
          href: "/pricing/one-pager",
        },
      },
    },
    {
      id: "how-it-works",
      type: "steps",
      background: "ground",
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
            body: "Documents, financing, and the ESOP itself — six gates, each verified, closing on day 120.",
          },
        ],
        link: { label: "Start the 2-Minute Fit Check", href: "/contact" },
      },
    },
    {
      id: "details",
      type: "pricingTabs",
      background: "band",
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
                label: "1 • 20%",
                title: "Engagement retainer",
                body: "Paid at signing. Refunded in full if we decline to continue, or if the deal stops before Gate 1 clears.",
              },
              {
                label: "2 • 15%",
                title: "Gate 1 fee",
                body: "Due only when the independent trustee issues the valuation adequacy letter.",
              },
              {
                label: "3 • 15%",
                title: "Gate 2 fee",
                body: "Due only when the lender issues its financing commitment.",
              },
              {
                label: "4 • 50%",
                title: "Success balance",
                body: "Half of the Managed fee — paid only at an actual closing.",
              },
            ],
            rules: [
              {
                marker: "✓",
                title: "We decline to continue?",
                body: "Every fee you have paid is refunded in full.",
              },
              {
                marker: "✓",
                title: "Stops at a gate?",
                body: "Fees for gates already cleared are kept. Everything else you have paid is refunded, and the retainer is refunded in full if the stop comes before Gate 1 clears.",
              },
              {
                marker: "—",
                title: "You withdraw for other reasons?",
                body: "Fees for gates you have already cleared are kept. Everything else you have paid is refunded.",
              },
              {
                marker: "✓",
                title: "No further Forhemit fees are due",
                body: "after the process stops.",
              },
              {
                marker: "✓",
                title: "Milestone fees are due only",
                body: "when their gate clears, never before.",
              },
            ],
            paragraphs: [
              "The milestone split for your tier is fixed in the written fee schedule at signing, and the 120-day clock runs from Documents-Ready. Independent professional fees remain separate and governed by your direct agreements with those specialists.",
              "You can keep a traditional sale open, too. Your quality-of-earnings report, financial cleanup, lender package, and organized documents largely transfer if you pivot to an outside buyer. The ESOP trustee's valuation does not transfer — it is a statutory deliverable prepared solely for the trustee. If you pivot, fees for gates already cleared are kept, everything else is refunded, and you keep the work.",
            ],
          },
          {
            id: "fee-picture",
            label: "Full fee picture",
            heading: "What a traditional sale charges — and what an ESOP charges",
            lede: "Every business sale carries professional fees. Here is the side-by-side category breakdown before anyone quotes you a number. Tap any underlined term for a plain-English definition.",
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
                    tip: "Quality of Earnings (QoE): an independent accountant's report verifying that your reported earnings are real and repeatable.",
                  },
                  { label: "Accounting & tax structuring", tag: "Common to both" },
                  { label: "Valuation / fairness opinion", tag: "Common to both" },
                  { label: "Buyer due diligence & data room costs", tag: "Common to both" },
                  { label: "Escrow agent" },
                  {
                    label: "Representations & warranties insurance",
                    tip: "Insurance that covers the seller's promises about the business if a claim arises after the sale.",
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
                    tip: "Lawyers who specialize in ESOPs and ERISA, the federal law that governs employee benefit plans.",
                  },
                  { label: "Independent trustee (and the trustee's counsel)" },
                  { label: "Independent valuation — the appraiser", tag: "Common to both" },
                  {
                    label: "Quality of Earnings",
                    tag: "Common to both",
                    tip: "Quality of Earnings (QoE): an independent accountant's report verifying that your reported earnings are real and repeatable.",
                  },
                  { label: "Your own attorney & tax advisor", tag: "Common to both" },
                  { label: "Lender / SBA financing fees" },
                  {
                    label: "Annual valuation & plan administration (post-closing)",
                  },
                ],
              },
            ],
            paragraphs: [
              "The real difference sits at the top of each column: a traditional sale's largest fee is typically a percentage of your enterprise value paid to a broker or investment banker. An ESOP transition replaces that open-ended commission with a fixed fee agreed in writing before work begins.",
              "If you change direction mid-way, operational deliverables such as financial cleanup, QoE, and lender packaging may be reusable depending on scope and timing. The ESOP trustee's valuation does not transfer.",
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
                selfGuided: "You file and organize in the checklist-first vault",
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
              "No blind commitments: independent professional fees are paid directly by you only after you review and approve each partner's written scope and fee estimate. Fixed means fixed: your tier is locked in writing at signing and never rises with your valuation.",
            ],
          },
        ],
      },
    },
    {
      id: "evidence",
      type: "prose",
      background: "ground",
      spacing: "compact",
      props: {
        eyebrow: "National ESOP Data",
        heading: "A proven exit path — now with fixed-fee clarity",
        lede: "Across the United States, 6,411 companies have transitioned to employee ownership. The federal and university data below describes ESOP companies nationwide, not Forhemit clients.",
      },
    },
    {
      id: "evidence-stats",
      type: "statsRow",
      background: "ground",
      spacing: "compact",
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
        note: "National ESOP statistics — 2023 U.S. Department of Labor Form 5500 data via NCEO. See notes & disclosures below.",
      },
    },
    {
      id: "evidence-research",
      type: "columns",
      background: "ground",
      spacing: "compact",
      props: {
        columns: [
          {
            title: "2.3–2.4% faster annual growth",
            body: "After establishing an ESOP, companies grew sales, employment, and sales per employee 2.3–2.4% per year faster than matched non-ESOP peers — roughly a quarter larger compounded over 10 years.",
          },
          {
            title: "Almost 3× the retirement assets",
            body: "Rutgers and Washington State research found ESOP participants accumulated nearly three times the retirement assets of comparable non-ESOP workers while earning 5–12% higher wages.",
          },
          {
            title: "Higher long-term survival",
            body: "In the same Rutgers research, employee-owned companies survived at markedly higher rates than matched peers — ownership functions as an operating resilience strategy, not just an exit.",
          },
        ],
      },
    },
    {
      id: "evidence-names",
      type: "namesGrid",
      background: "ground",
      spacing: "compact",
      props: {
        heading:
          "Recognizable American companies that chose majority employee ownership.",
        caption:
          "Examples from NCEO's Employee Ownership 150 (e.g., Publix Super Markets with 260,000 employees, W.L. Gore, maker of Gore-Tex). These are national examples of employee ownership, not Forhemit clients or endorsements.",
        names: [
          { name: "Publix Super Markets", href: "https://www.publix.com" },
          { name: "W.L. Gore & Associates", href: "https://www.gore.com" },
          { name: "King Arthur Baking", href: "https://www.kingarthurbaking.com" },
          { name: "Gensler", href: "https://www.gensler.com" },
          { name: "Burns & McDonnell", href: "https://www.burnsmcd.com" },
          { name: "WinCo Foods", href: "https://www.wincofoods.com" },
          { name: "Scheels All Sports", href: "https://www.scheels.com" },
          { name: "Davey Tree Expert", href: "https://www.davey.com" },
          { name: "Schreiber Foods", href: "https://www.schreiberfoods.com" },
          { name: "Black & Veatch", href: "https://www.bv.com" },
          { name: "HDR, Inc.", href: "https://www.hdrinc.com" },
          { name: "Parsons", href: "https://www.parsons.com" },
        ],
      },
    },
    {
      id: "advisors-and-speed",
      type: "columns",
      background: "band",
      props: {
        columns: [
          {
            eyebrow: "Bring your advisors",
            title: "Reviewing this with your CPA or attorney?",
            body: "Share the complete fee structure, milestone rules, and independent partner checklist on one clean printable page before our call.",
            link: { label: "Open the printable fee memo", href: "/pricing/one-pager" },
          },
          {
            eyebrow: "Modern execution",
            title: "Founded in 2026. Built for a 120-day clock.",
            body: "Forhemit was built to replace 9–18 month advisory drag with a disciplined 120-day Documents-Ready sequence. Your deal is staffed by vetted independent ERISA attorneys, trustees, and lenders — and you keep control of every signature.",
            link: { label: "Explore the four-month path", href: "/four-month-path" },
          },
        ],
      },
    },
    {
      id: "pricing-faq",
      type: "faqRows",
      background: "ground",
      props: {
        eyebrow: "Common Questions",
        heading: "Straight answers before you get on a call",
        items: [
          {
            question: "What independent third-party fees apply outside Forhemit's fee?",
            answer:
              "Every ESOP transaction requires independent specialists — typically ESOP/ERISA counsel, an independent trustee (and trustee counsel), an independent appraiser, and lender/QoE work where required. Their fees are separate from Forhemit's fee and are paid directly by your company only after you approve each firm's written scope and estimate.",
          },
          {
            question: "How is my Adjusted LTM EBITDA tier determined?",
            answer:
              "Your tier is set from your company's last 12 months of earnings, adjusted the way a buyer's accountant would adjust them, and locked in writing before work begins. The fee stays fixed regardless of where the independent valuation lands.",
          },
          {
            question: "How does the post-closing Annual Stewardship Fee work?",
            answer:
              "Managed clients pay a separate post-closing Annual Stewardship Fee of 2.5% of EBITDA for 12–24 months to support ongoing transition governance and operating cadence. If you opt for a standalone annual stewardship check-in ($2,500) first, it is credited in full toward the first-year fee if you upgrade to Managed within 12 months.",
          },
          {
            question: "Can I start with Self Guided ($3,000) and move to Custom or Managed later?",
            answer:
              "Yes. If you begin with Self Guided and decide within 12 months to move up, 100% of your $3,000 fee is credited toward your Custom or Managed fee. Managed needs at least $3 million in EBITDA. Custom is priced at 3 to 5% of valuation: the full price is agreed in writing before work begins, based on the expected value, and trued up once the independent valuation lands.",
          },
          {
            question: "Can I keep a traditional sale option open while exploring an ESOP?",
            answer:
              "Yes. Your Quality of Earnings report, financial cleanup, lender package, and organized documents largely transfer to a traditional sale if you pivot. The one statutory exception is the ESOP trustee's valuation, which is prepared solely for the trustee and does not transfer.",
          },
        ],
      },
    },
    {
      id: "closing",
      type: "closingPanel",
      props: {
        eyebrow: "Get in touch",
        heading: "One conversation. The whole price already on the table.",
        body: "Run it yourself with Self Guided ($3,000), or hand the execution calendar to a dedicated Managed lead (from $75,000). Start with a confidential suitability check or book an introductory call.",
        cta: { label: "Schedule a confidential suitability call", href: "/contact" },
        microcopy:
          "Self Guided: full refund before roadmap delivery and for 14 days after. Managed: every fee refunded in full if we decline; if a gate stops the deal, cleared gate fees are kept and everything else is refunded.",
        image: { src: "/images/home/hero.jpg", alt: "" },
      },
    },
    {
      id: "notes",
      type: "disclosureList",
      background: "ground",
      props: {
        eyebrow: "Notes",
        heading: "Notes & disclosures",
        notes: [
          "The statistics on this page are national ESOP results, not Forhemit client results. Sources: National Center for Employee Ownership (NCEO), Employee Ownership by the Numbers — 6,609 ESOPs at 6,411 companies, 15.1 million participants, over $2.1 trillion in assets (2023 Department of Labor Form 5500 data, the most recent available); Rutgers University study of closely held ESOP companies (Kruse & Blasi, 2000); Washington State study of ESOP participants (1997), both via NCEO.",
          "Self Guided and Managed are Forhemit's fees for its own work only. Independent professional fees are not included in either price, and are paid directly by you only after a written estimate you approve.",
          "The companies named on this page are examples of majority employee-owned companies from NCEO's Employee Ownership 150. They are not Forhemit clients, and their naming is not an endorsement.",
          "Your Managed tier is priced off your company's EBITDA — earnings before interest, taxes, depreciation and amortization, adjusted as a buyer's accountant would adjust them — and is fixed in the written fee schedule at signing. It does not change with the valuation.",
          "The milestone split for your tier is fixed in the written fee schedule at signing. The Annual Stewardship Fee, where it applies, is a separate post-closing service and is not included in the Managed fee.",
        ],
      },
    },
  ],
};
