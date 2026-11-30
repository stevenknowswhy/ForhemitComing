/**
 * /free-tools — hub data (Step 2 of the free-tools sequence).
 *
 * Linking rule (plan: PLAN-free-tools-sequence-2026-11-28): linked cards
 * point ONLY at pages that are live today. Tools still being built appear
 * in `upcomingTools` as plain, unlinked cards — no href, no dates, no
 * availability claims. When a later step ships a tool, move its entry from
 * `upcomingTools` into the right group in `toolGroups` in that step's PR.
 */

export interface ToolCard {
  name: string;
  promise: string;
  href: string;
}

export interface ToolGroup {
  id: string;
  title: string;
  intro: string;
  cards: ToolCard[];
}

export interface UpcomingTool {
  step: number;
  name: string;
  promise: string;
}

export const toolGroups: ToolGroup[] = [
  {
    id: "what-youd-keep",
    title: "What you'd keep",
    intro:
      "The money side of selling to your employees — the full cost, the timeline, and what the business is worth to the people who built it.",
    cards: [
      {
        name: "ESOP Cost Calculator",
        promise:
          "Your numbers against the published cost stack, with a three-way after-tax comparison of what you'd keep.",
        href: "/free-tools/cost-calculator",
      },
      {
        name: "Pricing & the Full Cost Stack",
        promise:
          "Every fee in the open: Self Guided at $3,000, Managed at $75K / $100K / $125K by tier, and the partner costs on top.",
        href: "/pricing",
      },
      {
        name: "The Four-Month Path",
        promise:
          "How a sale to your employees closes in ~120 days from Documents-Ready, gate by gate.",
        href: "/four-month-path",
      },
      {
        name: "For Business Owners",
        promise:
          "The owner's view: full price, your people as the buyers, and what changes — and what doesn't — after close.",
        href: "/business-owners",
      },
      {
        name: "Beyond the Balance Sheet",
        promise:
          "Our essay on what a business is worth beyond its numbers — and why that value argues for an employee sale.",
        href: "/beyond-the-balance-sheet",
      },
    ],
  },
  {
    id: "whether-you-fit",
    title: "Whether you fit",
    intro:
      "Honest screening before any sales conversation. If an employee sale is not a fit, these pages say so — and say why.",
    cards: [
      {
        name: "AI Feasibility Assessment (15–20 min)",
        promise:
          "Run the full feasibility prompt in your own AI assistant and get a structured read on whether an ESOP sale fits your business.",
        href: "/assess",
      },
      {
        name: "Frequently Asked Questions",
        promise:
          "Straight answers on Section 1042 tax-deferred treatment, seller notes, timelines, and how Forhemit works.",
        href: "/faq",
      },
      {
        name: "The Exit Crisis",
        promise:
          "Our essay on why waiting narrows a founder's options — most businesses taken to market never sell at all.",
        href: "/the-exit-crisis",
      },
    ],
  },
  {
    id: "for-your-advisors",
    title: "For your advisors",
    intro:
      "Pages written for the professionals a founder already trusts — send your advisor the one that matches their seat at the table.",
    cards: [
      {
        name: "For Attorneys",
        promise:
          "How an employee-ownership sale runs alongside your client's existing legal counsel, not around it.",
        href: "/legal-practices",
      },
      {
        name: "For Brokers",
        promise:
          "When a listing has no buyer, making one is another strategy — how brokers work with Forhemit.",
        href: "/brokers",
      },
      {
        name: "For CPAs & Accounting Firms",
        promise:
          "The Section 1042 and S-corp detail your clients will ask you to verify, set out in the open.",
        href: "/accounting-firms",
      },
      {
        name: "For Wealth Managers",
        promise:
          "How a seller note, deferred gain, and post-close income fit into your client's wider plan.",
        href: "/wealth-managers",
      },
    ],
  },
];

export const upcomingTools: UpcomingTool[] = [
  {
    step: 3,
    name: "State §1042 Lookup",
    promise:
      "How your state treats a Section 1042 election, from our 51-jurisdiction audit — searchable, with sources.",
  },
  {
    step: 4,
    name: "Documents-Ready, Defined",
    promise:
      "The published definition: the objective document checklist and the review window that starts the 120-day clock.",
  },
  {
    step: 5,
    name: "Evidence Register",
    promise:
      "Credentials, screening methodology, and milestone performance, published and updated as work lands.",
  },
  {
    step: 6,
    name: "ESOP vs EOT vs Buyer",
    promise:
      "The same exit three ways — employee stock plan, employee ownership trust, or a third-party buyer — side by side.",
  },
  {
    step: 7,
    name: "120-Day Path Planner",
    promise:
      "Enter a Documents-Ready date and see the four gate dates and the close date.",
  },
  {
    step: 8,
    name: "Fit Check Page",
    promise:
      "The 2-Minute Check as a shareable page an advisor can send a founder directly.",
  },
  {
    step: 9,
    name: "Documents-Ready Checklist",
    promise:
      "The checklist as a tool: tick what you have, get your readiness score and the exact missing list.",
  },
  {
    step: 10,
    name: "Can Cash Flow Carry an ESOP?",
    promise:
      "A debt-service and deductible-contribution screening for the company that will carry the loan.",
  },
  {
    step: 11,
    name: "§1042 Eligibility Checker",
    promise:
      "Entity, percentage, holding period, and reinvestment intent — an educational read on eligibility, not advice.",
  },
];
