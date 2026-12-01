-- Forhemit backend — Phase 2 client-safe views (Step 4 of the Phase 2 build)
-- Project: forhemit-prod (ntiowizsdnatiyucnpdd), us-west-1
-- Spec: AUTH-PHASE2-BUILD-DRAFT-2026-11-27.md (Step 4), rulings D4 A / D5 A
--       (RULINGS-auth-phase2-D1-D5-2026-11-27.md).
-- Prerequisite: 005_phase2_auth.sql (the client SELECT policies these views
--       rely on — both views are security_invoker, so the caller's RLS on
--       cases / checklist_items is what scopes the rows).
--
-- STATUS: FINAL — repo artifact only; NOT applied to any database. Apply in
-- the Supabase SQL editor after 005, when Stefano gives the Step 4 go.
-- Kept as a companion file rather than folded into 005 for two reasons:
-- (1) 005 stays byte-close to the draft Stefano reviewed on 2026-11-27, so
-- that review stands; (2) these views were gated on the gate_status key
-- audit (docs/gate-status-key-audit.md), a separate reviewable artifact —
-- and the spec's rollback treats views as their own unit (drop the views,
-- nothing else changes).
--
-- Access: like the Phase 1 tables, these views rely on the project's
-- default privileges for the authenticated role; no anon access is granted
-- or intended (and with security_invoker, an unauthenticated caller has no
-- underlying RLS access in any case).

-- ---------- client_case_status ----------
-- One row per case the caller can access (RLS via security_invoker).
-- Columns: case id, client name, phase, engagement path, the four gates as
-- cleared flags, documents_ready_at, last update. The cleared/pending LABEL
-- and the D5 A gate display NAMES are UI-layer (Step 7) — this view exposes
-- state only, never names, never raw gate_status.
--
-- GATE COLUMNS — READ BEFORE APPLYING: per the gate-status audit
-- (docs/gate-status-key-audit.md), cases.gate_status contains NO client-safe
-- source for the four D5 gates today. Its `gates` object can only ever hold
-- the spine's two internal evaluators (`documents-ready`, `closing`), with
-- PASS/FAIL results and timestamps — classified INTERNAL, never projected.
-- The four gates' real clearance state lives in checklist-item review
-- states, not in gate_status. The four columns below are therefore
-- pending-by-construction (false): truthful for every current case (all
-- TEST cases are pre-Gate-1) and the safe default for any future case.
-- They exist now so the Step 7 portal contract is stable. DO NOT wire a
-- real client to this view until Stefano rules the follow-up sourcing
-- (audit §5: project from the checklist gate items, or have the spine
-- write a client-safe gate projection) and this view is revised.

create or replace view public.client_case_status
  with (security_invoker = true) as
select
  c.id,
  c.client_name,
  c.phase,
  c.gate_status ->> 'path' as engagement_path,  -- client-safe key (audit §3)
  false as gate_1_cleared,  -- pending-by-construction — see header + audit §4
  false as gate_2_cleared,  -- pending-by-construction — see header + audit §4
  false as gate_3_cleared,  -- pending-by-construction — see header + audit §4
  false as gate_4_cleared,  -- pending-by-construction — see header + audit §4
  c.documents_ready_at,
  c.updated_at
from public.cases c;

-- ---------- client_documents_needed ----------
-- RULED D4 A filter: checklist items for the caller's case(s) that are
-- (a) still open and (b) owner = 'client' (client-actionable only).
-- Projection deliberately EXCLUDES: id and code (the item id embeds the
-- EC code — clients never see EC codes), status, owner, reviewer detail,
-- and any count of internal items. Case scoping comes from RLS
-- (security_invoker over the client_read_checklist policy from 005).
-- Note: 'open' is the spine's literal open status as mirrored by the sync;
-- items move out of this view when the spine records any other status
-- (completed / reviewed / …).

create or replace view public.client_documents_needed
  with (security_invoker = true) as
select
  ci.case_id,
  ci.title,
  ci.due_at
from public.checklist_items ci
where ci.status = 'open'
  and ci.owner = 'client';

-- ---------- Verification ----------
-- (Spec Step 4 verify — runs with the Step 8 test invites, using the
-- JWT-impersonation pattern from 005's verification section.)
-- 1) As the TEST-001 client JWT: both views return TEST-001 rows only;
--    client_case_status returns exactly one row (TEST-001) with
--    engagement_path set and all four gate flags false.
-- 2) client_documents_needed returns only items with owner 'client' and
--    status open, and NO returned column contains an EC code, a hash, a
--    reviewer name, or a hold reason — in any row, for any test case.
-- 3) As an unauthenticated request: both views return 0 rows.
-- 4) As the admin JWT: both views return all cases' rows (admin RLS on the
--    base tables is unchanged by 005/006).
-- 5) Cross-case: as the TEST-002 client JWT, no TEST-001 row appears in
--    either view (and vice versa).
