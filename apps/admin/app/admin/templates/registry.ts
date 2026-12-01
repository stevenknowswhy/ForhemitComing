/**
 * Template Form Registry
 * ──────────────────────
 * To add a new template form:
 *   1. Create a form component in ./forms/YourForm.tsx
 *      - It must accept `ref` (forwardRef) with a `TemplateFormHandle`
 *      - It must accept `initialData?: Record<string, unknown>`
 *   2. Add an entry to `templateFormRegistry` below
 *   3. Seed the template in Convex (documentTemplates.seed) with a matching `formKey`
 *
 * That's it — the TemplatesTab and DocumentPreviewModal will pick it up automatically.
 *
 * The form contract (TemplateFormHandle / TemplateFormProps /
 * TemplateFormEntry) lives in the shared package —
 * @forhemit/shared/lib/template-forms (promoted 2026-11-30, ruling
 * D13 B) — and is re-exported here so existing imports from this
 * module keep working unchanged. Only the registry array and its
 * lookup helper remain app-local.
 */

import type {
  TemplateFormHandle,
  TemplateFormProps,
  TemplateFormEntry,
} from "@forhemit/shared/lib/template-forms";

export type { TemplateFormHandle, TemplateFormProps, TemplateFormEntry };

/**
 * ╔══════════════════════════════════════════╗
 * ║  REGISTER NEW TEMPLATE FORMS HERE       ║
 * ╚══════════════════════════════════════════╝
 *
 * Each entry maps a `formKey` (stored in Convex) to a lazy-loaded form component.
 * The `formKey` is how the modal knows which form to render for a given template.
 */
export const templateFormRegistry: TemplateFormEntry[] = [
  {
    formKey: "engagement-letter",
    label: "Engagement Letter",
    component: () => import("./forms/engagement-letter"),
  },
  {
    formKey: "esop-cost-reference",
    label: "ESOP Cost Reference",
    component: () => import("./forms/ESOPCostReferenceForm"),
  },
  {
    formKey: "esop-head-to-head",
    label: "ESOP Head-to-Head",
    component: () => import("./forms/ESOPHeadToHeadForm"),
  },
   {
     formKey: "template-builder-guide",
     label: "Template Builder Guide",
     component: () => import("./forms/TemplateBuilderGuide"),
   },
   {
     formKey: "esop-term-sheet",
     label: "ESOP Term Sheet",
     component: () => import("./forms/esop-term-sheet"),
   },
   {
     formKey: "deal-intake",
     label: "Deal Intake — Credit Memo",
     component: () => import("./forms/deal-intake"),
   },
   {
     formKey: "sba-esop-package",
     label: "SBA ESOP Lender Package",
     component: () => import("./forms/sba-esop-package"),
   },
   {
     formKey: "deal-flow-system",
     label: "ESOP Deal Flow System",
     component: () => import("./forms/deal-flow-system"),
   },
   {
     formKey: "lender-qa-tracker",
     label: "Lender Q&A Tracker",
     component: () => import("./forms/lender-qa-tracker"),
   },
   {
     formKey: "esop-repayment-model",
     label: "ESOP Repayment & Amortization Model",
     component: () => import("./forms/esop-repayment-model"),
   },
   {
     formKey: "intro-letter-generator",
     label: "Introduction Letter Generator",
     component: () => import("./forms/intro-letter-generator"),
   },
   {
     formKey: "stewardship-agreement",
     label: "Transition Stewardship Agreement",
     component: () => import("./forms/stewardship-agreement"),
   },
   {
     formKey: "engagement-letter-standalone",
     label: "Engagement Letter (Standalone)",
     component: () => import("./forms/engagement-letter/StandaloneEngagementLetterForm"),
   },
   {
     formKey: "stewardship-agreement-standalone",
     label: "Transition Stewardship Agreement (Standalone)",
     component: () => import("./forms/stewardship-agreement/StandaloneStewardshipAgreementForm"),
   },
   // ───────── Add new forms below ─────────
  // {
  //   formKey: "deal-structure-summary",
  //   label: "Deal Structure Summary",
  //   component: () => import("./forms/DealStructureSummaryForm"),
  // },
];

/** Look up a form entry by its formKey */
export function getFormEntry(
  formKey: string
): TemplateFormEntry | undefined {
  return templateFormRegistry.find((entry) => entry.formKey === formKey);
}
