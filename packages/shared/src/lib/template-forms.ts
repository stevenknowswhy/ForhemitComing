/**
 * Template Form Contract (shared)
 * ────────────────────────────────
 * The full template-form contract, promoted here from the admin app's
 * registry (Graphify D4 usability review 2026-11-29; completeness ruling
 * D13 B, 2026-11-30: "promote an updated full contract to packages/shared").
 *
 * This file is the contract ONLY — the types every template form and every
 * registry entry must satisfy. The registry array itself stays app-local:
 * its entries lazy-import form components that live inside each app
 * (admin: apps/admin/app/admin/templates/registry.ts).
 *
 * To add a template form in an app:
 *   1. Create a form component accepting `ref` (forwardRef) with a
 *      `TemplateFormHandle`, plus `initialData?: Record<string, unknown>`.
 *   2. Add a `TemplateFormEntry` to the app's registry with a `formKey`
 *      matching the Convex documentTemplates record.
 */

import type { ComponentType, Ref } from "react";

/** Every template form must expose this handle via forwardRef + useImperativeHandle */
export interface TemplateFormHandle {
  /** Returns the current form data for logging / reprinting */
  getFormData: () => Record<string, unknown>;
  /** Returns the form's root DOM node for PDF rendering (fallback for html2canvas) */
  getContainerRef: () => HTMLDivElement | null;
  /**
   * Optional: If the form provides its own PDF generator (e.g. jsPDF-based),
   * the modal will call this instead of html2canvas. Returns void when done.
   */
  generatePDF?: () => Promise<void>;
  /**
   * Optional: If the form needs special printing behavior (e.g. printing only
   * the contract DOM, not the data-entry UI), implement this method.
   */
  printContract?: () => void;
}

/** Props that every template form component must accept */
export interface TemplateFormProps {
  ref?: Ref<TemplateFormHandle>;
  initialData?: Record<string, unknown>;
}

/** Registry entry – connects a Convex `formKey` to a lazy-loaded React component */
export interface TemplateFormEntry {
  /** Must match `formKey` on the Convex documentTemplates record */
  formKey: string;
  /** Human-readable label (used as PDF filename prefix) */
  label: string;
  /** Lazy-loaded component */
  component: () => Promise<{
    default: ComponentType<TemplateFormProps>;
  }>;
}
