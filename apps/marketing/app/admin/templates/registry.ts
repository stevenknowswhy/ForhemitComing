/**
 * Template form contract for the marketing app.
 *
 * Promoted to the shared package (completeness ruling D13 B, 2026-11-30):
 * the full contract — TemplateFormHandle, TemplateFormProps,
 * TemplateFormEntry — now lives in @forhemit/shared/lib/template-forms,
 * matching the admin app's living interface (HTMLDivElement container ref,
 * optional generatePDF / printContract). This module re-exports it so the
 * marketing templates path keeps a single local import point.
 *
 * Marketing has no template forms or registry entries yet; when it gains
 * them, the registry array belongs here, typed by TemplateFormEntry.
 */
export type {
  TemplateFormHandle,
  TemplateFormProps,
  TemplateFormEntry,
} from "@forhemit/shared/lib/template-forms";
