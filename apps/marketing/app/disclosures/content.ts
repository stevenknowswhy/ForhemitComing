import type { PageDefinition } from "@forhemit/shared/modules";

/**
 * The Notes & Disclosures page (D205), rendered by the DisclosureList
 * module (D111). The note text is carried VERBATIM from its sources —
 * never rewritten for this page:
 * - Notes 1–5 are the pricing page's numbered "Notes & disclosures",
 *   word for word from the approved pricing final draft
 *   (PRICING-saas-redesign-2026-12-02.html).
 * - Note 6 is the homepage's statistics source note, word for word
 *   from app/home/content.ts.
 * Two carryovers read as written for their original page ("on this
 * page" in notes 1 and 3; "linked in the footer" in note 6). They are
 * included as written per the no-rewriting rule and flagged in the
 * build report for an owner ruling.
 */
export const disclosuresContent: PageDefinition = {
  modules: [
    {
      id: "notes",
      type: "disclosureList",
      props: {
        eyebrow: "Legal",
        heading: "Notes & disclosures",
        notes: [
          "The statistics on this page are national ESOP results, not Forhemit client results. Sources: National Center for Employee Ownership (NCEO), Employee Ownership by the Numbers — 6,609 ESOPs at 6,411 companies, 15.1 million participants, over $2.1 trillion in assets (2023 Department of Labor Form 5500 data, the most recent available); Rutgers University study of closely held ESOP companies (Kruse & Blasi, 2000); Washington State study of ESOP participants (1997), both via NCEO.",
          "Self Guided and Managed are Forhemit's fees for its own work only. Independent professional fees are not included in either price, and are paid directly by you only after a written estimate you approve.",
          "The companies named on this page are examples of majority employee-owned companies from NCEO's Employee Ownership 150. They are not Forhemit clients, and their naming is not an endorsement.",
          "Your Managed tier is priced off your company's EBITDA — earnings before interest, taxes, depreciation and amortisation, adjusted as a buyer's accountant would adjust them — and is fixed in the written fee schedule at signing. It does not change with the valuation.",
          "The milestone split for your tier is fixed in the written fee schedule at signing. The Annual Stewardship Fee, where it applies, is a separate post-closing service and is not included in the Managed fee.",
          "National ESOP statistics — 2023 U.S. Department of Labor Form 5500 data, as compiled by the National Center for Employee Ownership. These describe ESOP companies generally, not Forhemit clients. Full notes & disclosures are linked in the footer.",
        ],
      },
    },
  ],
};
