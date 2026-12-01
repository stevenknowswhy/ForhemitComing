// Client portal (Phase 2 Step 7) — types for the app-owned auth tables and
// the client-safe views from the Step 3/4 migration
// (supabase/005_phase2_auth.sql). The portal reads ONLY these shapes, all
// through the RLS-bound client: no raw `cases` / `checklist_items` reads,
// so internal fields (gate_status jsonb, hashes, reviewer detail) can never
// reach this code.

/** public.case_access — the user↔case link (RULED D1 A / D2 A). */
export interface CaseAccessRow {
  user_id: string;
  case_id: string;
  access: "client" | "partner";
  granted_at: string;
  granted_by: string | null;
}

export type GateState = "cleared" | "pending";

/**
 * public.client_case_status view (Step 4). One row per case the caller has
 * access to. Gates are projected cleared/pending only. `next_call_*` are
 * the only scheduling fields the portal may show, and only when the view
 * carries them (no invented scheduling).
 */
export interface ClientCaseStatus {
  case_id: string;
  client_name: string;
  /** Presentable phase string from the view (client-safe projection). */
  phase: string;
  gate_1_status: GateState;
  gate_2_status: GateState;
  gate_3_status: GateState;
  gate_4_status: GateState;
  documents_ready_at: string | null;
  /** Plain-words next step, when the view provides one. */
  next_step: string | null;
  /** Next scheduled call, only when present in the case data. */
  next_call_at: string | null;
  next_call_label: string | null;
}

/**
 * public.client_documents_needed view (Step 4, RULED D4 A): open checklist
 * items whose owner is the client — client-actionable only.
 */
export interface ClientDocumentNeeded {
  case_id: string;
  title: string;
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
  key: "gate_1_status" | "gate_2_status" | "gate_3_status" | "gate_4_status";
  gate: string;
  day: string;
  name: string;
}> = [
  {
    key: "gate_1_status",
    gate: "Gate 1",
    day: "Day 45",
    name: "Your company's value is confirmed",
  },
  {
    key: "gate_2_status",
    gate: "Gate 2",
    day: "Day 60",
    name: "Your lender has committed",
  },
  {
    key: "gate_3_status",
    gate: "Gate 3",
    day: "Day 75",
    name: "The final numbers check out",
  },
  {
    key: "gate_4_status",
    gate: "Gate 4",
    day: "Day 90",
    name: "Your trustee signs off",
  },
];
