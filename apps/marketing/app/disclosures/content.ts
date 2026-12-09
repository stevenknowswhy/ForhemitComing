import type { PageDefinition } from "@forhemit/shared/modules";

/**
 * The Notes & Disclosures page (D205), rendered by the DisclosureList
 * module (D111). Sources from pricing and home content, with carryover
 * wording ("on this page" in notes 1 & 3; trailing footer self-reference
 * in note 6) reconciled for /disclosures per owner ruling.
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
          "The statistics on Forhemit.com are national ESOP results, not Forhemit client results. Sources: National Center for Employee Ownership (NCEO), Employee Ownership by the Numbers — 6,609 ESOPs at 6,411 companies, 15.1 million participants, over $2.1 trillion in assets (2023 Department of Labor Form 5500 data, the most recent available); Rutgers University study of closely held ESOP companies (Kruse & Blasi, 2000); Washington State study of ESOP participants (1997), both via NCEO.",
          "Self Guided and Managed are Forhemit's fees for its own work only. Independent professional fees are not included in either price, and are paid directly by you only after a written estimate you approve.",
          "The companies named across this site are examples of majority employee-owned companies from NCEO's Employee Ownership 150. They are not Forhemit clients, and their naming is not an endorsement.",
          "Your Managed tier is priced off your company's EBITDA — earnings before interest, taxes, depreciation and amortisation, adjusted as a buyer's accountant would adjust them — and is fixed in the written fee schedule at signing. It does not change with the valuation.",
          "The milestone split for your tier is fixed in the written fee schedule at signing. The Annual Stewardship Fee, where it applies, is a separate post-closing service and is not included in the Managed fee.",
          "National ESOP statistics — 2023 U.S. Department of Labor Form 5500 data, as compiled by the National Center for Employee Ownership. These describe ESOP companies generally, not Forhemit clients.",
        ],
      },
    },
  ],
};
