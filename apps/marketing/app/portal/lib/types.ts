// Client portal (Phase 2 Step 7) — types for the app-owned auth tables and
// the client-safe views from the Step 3/4 migrations
// (supabase/005_phase2_auth.sql + supabase/006_client_safe_views.sql).
// The view shapes below match 006 EXACTLY (reconciled 2026-11-30 against
// the merged migration — the spec's draft column names differed). The
// portal reads ONLY these shapes, all through the RLS-bound client: no raw
// `cases` / `checklist_items` reads, so internal fields (gate_status jsonb,
// hashes, reviewer detail) can never reach this code.

/** public.case_access — the user↔case link (RULED D1 A / D2 A). */
export interface CaseAccessRow {
  user_id: string;
  case_id: string;
  access: "client" | "partner";
  granted_at: string;
  granted_by: string | null;
}

/**
 * public.client_case_status view (Step 4, supabase/006_client_safe_views.sql).
 * One row per case the caller has access to. The view's id column IS the
 * case id. Gates are boolean cleared flags (pending-by-construction false
 * until the follow-up gate sourcing is ruled — see the 006 header). The
 * view carries NO next-step or scheduling fields, so the portal renders
 * none (no invented scheduling).
 */
export interface ClientCaseStatus {
  /** The case id (the view projects cases.id under the name `id`). */
  id: string;
  client_name: string;
  /** Presentable phase string from the view (client-safe projection). */
  phase: string;
  /** Client-safe engagement path projected from gate_status (audit §3). */
  engagement_path: string | null;
  gate_1_cleared: boolean;
  gate_2_cleared: boolean;
  gate_3_cleared: boolean;
  gate_4_cleared: boolean;
  documents_ready_at: string | null;
  updated_at: string;
}

/**
 * public.client_documents_needed view (Step 4, RULED D4 A): open checklist
 * items whose owner is the client — client-actionable only.
 */
export interface ClientDocumentNeeded {
  case_id: string;
  title: string;
  /** Due date when the checklist item carries one (006 projects due_at). */
  due_at: string | null;
}

/** public.portal_messages (RULED D3 A) — one thread per case. */
export interface PortalMessage {
  id: string;
  case_id: string;
  author_id: string;
  author_role: "client" | "admin";
  body: string;
  created_at: string;
}

/** The four gates under the RULED D5 A names, day shown underneath. */
export const GATE_DEFS: ReadonlyArray<{
  key: "gate_1_cleared" | "gate_2_cleared" | "gate_3_cleared" | "gate_4_cleared";
  gate: string;
  day: string;
  name: string;
}> = [
  {
    key: "gate_1_cleared",
    gate: "Gate 1",
    day: "Day 45",
    name: "Your company's value is confirmed",
  },
  {
    key: "gate_2_cleared",
    gate: "Gate 2",
    day: "Day 60",
    name: "Your lender has committed",
  },
  {
    key: "gate_3_cleared",
    gate: "Gate 3",
    day: "Day 75",
    name: "The final numbers check out",
  },
  {
    key: "gate_4_cleared",
    gate: "Gate 4",
    day: "Day 90",
    name: "Your trustee signs off",
  },
];
