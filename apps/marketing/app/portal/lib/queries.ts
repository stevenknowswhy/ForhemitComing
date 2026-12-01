// Portal reads (Phase 2 Step 7) — server-side, all through the RLS-bound
// Supabase client (the signed-in user's session; Postgres RLS enforces
// case access). No service-role key anywhere in the portal.

import type { SupabaseClient } from "@supabase/supabase-js";
import type {
  CaseAccessRow,
  ClientCaseStatus,
  ClientDocumentNeeded,
  PortalMessage,
} from "./types";

/** Every case the signed-in user can view (D2 A: possibly several). */
export async function getMyCaseAccess(
  supabase: SupabaseClient,
  userId: string
): Promise<CaseAccessRow[]> {
  const { data, error } = await supabase
    .from("case_access")
    .select("user_id, case_id, access, granted_at, granted_by")
    .eq("user_id", userId)
    .order("granted_at", { ascending: true });
  if (error) throw new Error(`case_access read failed: ${error.message}`);
  return (data ?? []) as CaseAccessRow[];
}

/** Status for one case from the client-safe view (null if not visible). */
export async function getCaseStatus(
  supabase: SupabaseClient,
  caseId: string
): Promise<ClientCaseStatus | null> {
  const { data, error } = await supabase
    .from("client_case_status")
    .select("*")
    .eq("id", caseId) // 006 projects the case id as `id`, not `case_id`
    .maybeSingle();
  if (error) throw new Error(`client_case_status read failed: ${error.message}`);
  return (data as ClientCaseStatus | null) ?? null;
}

/** Documents still needed from the client (D4 A filter lives in the view). */
export async function getDocumentsNeeded(
  supabase: SupabaseClient,
  caseId: string
): Promise<ClientDocumentNeeded[]> {
  const { data, error } = await supabase
    .from("client_documents_needed")
    .select("*")
    .eq("case_id", caseId);
  if (error) {
    throw new Error(`client_documents_needed read failed: ${error.message}`);
  }
  return (data ?? []) as ClientDocumentNeeded[];
}

/** The case message thread, oldest first (D3 A). */
export async function getMessages(
  supabase: SupabaseClient,
  caseId: string
): Promise<PortalMessage[]> {
  const { data, error } = await supabase
    .from("portal_messages")
    .select("id, case_id, author_id, author_role, body, created_at")
    .eq("case_id", caseId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`portal_messages read failed: ${error.message}`);
  return (data ?? []) as PortalMessage[];
}
