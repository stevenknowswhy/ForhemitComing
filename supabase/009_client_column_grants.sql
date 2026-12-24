-- Forhemit backend — Phase 2 client column grants (F2 fix draft)
-- Project: forhemit-prod (ntiowizsdnatiyucnpdd), us-west-1
-- Source: T3 Code review of main at 928b67f (2026-12-24), finding F2,
--       ranked fix plan Wave 1 Rank 1 (FIX-PLAN-ranked-2026-12-24.md).
-- Prerequisite: 005_phase2_auth.sql and 006_client_safe_views.sql
--       (the client SELECT policies and the security_invoker views this
--       file narrows). Apply only after both, and only in this order.
--
-- STATUS: FINAL — repo artifact only; NOT applied to any database.
-- DO NOT APPLY until BOTH gates clear:
--   (1) Stefano gives the go for this migration, and
--   (2) the F2 SQL check (fix plan Appendix A: has_column_privilege for
--       authenticated on cases.gate_status and checklist_items.code,
--       plus the pg_policies listing) has been run against production
--       and its result confirms the exposure this file closes.
-- If the check comes back showing the column privileges are already
-- restricted, this file is unnecessary and should be retired, not
-- applied.
--
-- WHAT THIS DOES: 005's client policies scope ROWS (a client reads only
-- cases they have access to), but nothing restricts COLUMNS: under the
-- project's default privileges, the authenticated role holds broad
-- table SELECT, so an invited client can bypass the portal and read
-- every column of cases / checklist_items directly, including the
-- internal fields the 006 views deliberately omit (checklist_items.code
-- with its EC codes, reviewer detail, and the rest of the cases row).
-- This file revokes the broad grants and re-grants SELECT on exactly
-- the columns the two client-safe views touch. Row scoping is unchanged
-- (RLS in 005 does that); admin paths use the service role and are
-- unaffected; anon is granted nothing.
--
-- RESIDUAL EXPOSURE — READ BEFORE APPLYING: both views are
-- security_invoker, so the caller needs privileges on every column a
-- view references, including filter and projection-source columns that
-- the view itself never outputs:
--   * cases.gate_status — the view projects only gate_status ->> 'path'
--     (the client-safe key, audit §3), but the column grant below makes
--     the whole jsonb directly readable on the client's OWN cases,
--     including the internal keys the gate-status audit classified
--     INTERNAL (gates, items_by_status, holds).
--   * checklist_items.status / owner — used only in the
--     client_documents_needed WHERE clause, but directly readable on
--     the client's own cases once granted.
-- RLS still confines every read to cases the caller has access to, and
-- no other column becomes readable. Fully closing this residual needs
-- one of two ruled follow-ups, neither of which this draft takes:
--   (a) the spine sync writes a client-safe engagement_path column on
--       cases and 006 is revised to project it instead of gate_status
--       (and the documents view's filters move into that projection), or
--   (b) the views are rebuilt security_definer with explicit
--       has_case_access scoping inside the view definition.
-- Until one is ruled, this file is a narrowing, not a full close.
--
-- F19 — NOT IN THIS FILE: the client_case_status gate flags stay
-- pending-by-construction (false), exactly as 006 defines them. No
-- authoritative gate-item mapping exists in these migrations to derive
-- them from: the clearance state lives in checklist_items review state
-- (006 header; docs/gate-status-key-audit.md §4), the spine's drafting
-- locks identify only EC-077 (Gate 2) and EC-080 (Gate 3), the Gate 1
-- and Gate 4 checklist items are not identified anywhere, and 006
-- itself bars wiring a real client to the view until Stefano rules the
-- follow-up sourcing (audit §5). Deriving two flags and leaving two
-- fabricated was rejected. A future revision of 006, after that ruling,
-- is where the flags become:
--   exists (select 1 from public.checklist_items ci
--           where ci.case_id = c.id and ci.code = '<ruled EC code>'
--             and ci.status = 'reviewed')

-- ---------- cases: narrow authenticated SELECT to the view's columns ----------

revoke select on public.cases from authenticated;
revoke select on public.cases from anon;

-- Columns referenced by client_case_status (006): id, client_name,
-- phase, gate_status (projection source for engagement_path, see the
-- residual-exposure note above), documents_ready_at, updated_at.
grant select (
  id,
  client_name,
  phase,
  gate_status,
  documents_ready_at,
  updated_at
) on public.cases to authenticated;

-- ---------- checklist_items: narrow authenticated SELECT likewise ----------

revoke select on public.checklist_items from authenticated;
revoke select on public.checklist_items from anon;

-- Columns referenced by client_documents_needed (006): case_id, title,
-- due_at (projected); status, owner (filter only, see the
-- residual-exposure note above). code is deliberately NOT granted: EC
-- codes are internal (RULED D4 A) and the view never projects it.
grant select (
  case_id,
  title,
  due_at,
  status,
  owner
) on public.checklist_items to authenticated;

-- ---------- Verification ----------
-- Run after applying, before any client is told the portal changed.
-- 1) Column privileges for the authenticated role:
--      select has_column_privilege('authenticated', 'public.checklist_items', 'code', 'select');
--    must return FALSE (it returned true before this migration, per
--    the F2 check). Spot-check two more internal columns the same way
--    (any cases / checklist_items column not granted above) — all must
--    return FALSE. has_column_privilege on cases.gate_status returns
--    TRUE by design (see residual exposure) until follow-up (a) or (b)
--    is ruled and shipped.
-- 2) As the TEST-001 client JWT (005/006 verification pattern): both
--    006 views still return TEST-001 rows only; a direct PostgREST
--    select of checklist_items.code fails with a permission error,
--    while a direct select of the granted columns returns TEST-001
--    rows only.
-- 3) As an unauthenticated request: direct selects on both tables fail
--    with a permission error (not merely zero rows), and both views
--    still return 0 rows.
-- 4) As the admin JWT and via the service role: reads are unchanged.
--
-- Rollback: re-grant the project defaults this file revoked:
--   grant select on public.cases to authenticated;
--   grant select on public.checklist_items to authenticated;
-- (anon is not re-granted: it held no intended access before or after.)
