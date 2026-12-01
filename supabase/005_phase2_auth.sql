-- Forhemit backend — Phase 2 auth migration (Step 3 of the Phase 2 build)
-- Project: forhemit-prod (ntiowizsdnatiyucnpdd), us-west-1
-- Spec: AUTH-PHASE2-BUILD-DRAFT-2026-11-27.md (Step 3), rulings in
--       RULINGS-auth-phase2-D1-D5-2026-11-27.md (D1 A, D2 A, D3 A);
--       build go-ahead: D12 A, website-completeness rulings 2026-11-30.
--
-- STATUS: FINAL — ready to apply in the Supabase SQL editor (the route used
-- for 001/004) when Stefano gives the Step 3 go. This file is delivered as a
-- repo artifact only; it has NOT been applied to any database.
-- Provenance: finalized 2026-11-30 from 005_phase2_auth_DRAFT.sql (drafted
-- 2026-11-27 for Stefano's review). Changes from the draft are editorial
-- (this header; the Step 4 pointer below now names the companion file
-- 006_client_safe_views.sql). The SQL itself is the reviewed draft,
-- unchanged — including one deliberate strengthening over the spec's §2
-- sketch: clients may read their OWN case_access rows (policy
-- client_read_own_access) so the portal can list "your cases". It is
-- read-only, own-rows-only, and reveals nothing the cases policy does not
-- already reveal; strike that one policy before applying if the stricter
-- admin-only reading is preferred.
--
-- Numbering: 001 = Phase 1 schema (applied 2026-11-25), 002 = outreach import
-- (applied 2026-11-25), 003 = pipeline G3 draft in forhemit-pipeline-staging
-- (HELD, not applied — touches outreach_contacts only), 004 = cases.documents_
-- ready_at (applied 2026-11-26). This file is 005 so no filename collides.
-- It touches none of 003's tables, so it is application-order independent of 003.
--
-- Principles (unchanged): spine is source of truth; mirror tables stay
-- sync-written only; RLS on everywhere; existing Phase 1 admin policies are
-- NOT modified by this migration — every policy below is additive.

-- ---------- D1 A: case_access (app-owned link table; sync never writes it) ----------

create table if not exists public.case_access (
  user_id    uuid not null references auth.users(id) on delete cascade,
  case_id    text not null references public.cases(id) on delete cascade,
  access     text not null default 'client' check (access in ('client','partner')),
  granted_at timestamptz not null default now(),
  granted_by text,
  primary key (user_id, case_id)
);
create index if not exists case_access_case_idx on public.case_access(case_id);

-- ---------- D3 A: portal_messages (app-owned; one thread per case) ----------

create table if not exists public.portal_messages (
  id          uuid primary key default gen_random_uuid(),
  case_id     text not null references public.cases(id) on delete cascade,
  author_id   uuid not null references auth.users(id) on delete cascade,
  author_role text not null check (author_role in ('client','admin')),
  body        text not null check (char_length(body) between 1 and 4000),
  created_at  timestamptz not null default now()
);
create index if not exists portal_messages_case_idx
  on public.portal_messages(case_id, created_at);

-- ---------- Helper: does the calling user have access to this case? ----------
-- Reads only case_access. Policies ON case_access itself must NOT call this
-- function (recursion) — they use auth.uid() / public.is_admin() directly.

create or replace function public.has_case_access(cid text) returns boolean
language sql stable as $$
  select exists (select 1 from public.case_access
                 where user_id = auth.uid() and case_id = cid)
$$;

-- ---------- Row Level Security ----------

alter table public.case_access    enable row level security;
alter table public.portal_messages enable row level security;

-- case_access: admin manages; a user may read only their own access rows
-- (so the portal can list "your cases"). No client insert/update/delete —
-- rows are written by the Step 8 invite action via the service role.

drop policy if exists admin_all_case_access on public.case_access;
create policy admin_all_case_access on public.case_access for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists client_read_own_access on public.case_access;
create policy client_read_own_access on public.case_access for select
  using (user_id = auth.uid());

-- cases / checklist_items: clients read ONLY cases they have access to.
-- (Step 4 adds client-safe views on top — companion file
-- 006_client_safe_views.sql; the views are security_invoker and rely on
-- these policies. If the views ever prove sufficient on their own, the
-- checklist_items policy below is the one marked for possible removal —
-- the cases policy stays.)

drop policy if exists client_read_cases on public.cases;
create policy client_read_cases on public.cases for select
  using (public.has_case_access(id));

drop policy if exists client_read_checklist on public.checklist_items;
create policy client_read_checklist on public.checklist_items for select
  using (public.has_case_access(case_id));

-- portal_messages: a case viewer reads the thread and posts to it — only to
-- a case they have access to, only as themselves, only with role 'client'
-- (a client JWT can never mint an 'admin' message). No client update/delete.
-- Admin reads and posts to every thread via is_admin().

drop policy if exists client_read_messages on public.portal_messages;
create policy client_read_messages on public.portal_messages for select
  using (public.has_case_access(case_id));

drop policy if exists client_post_messages on public.portal_messages;
create policy client_post_messages on public.portal_messages for insert
  with check (public.has_case_access(case_id)
              and author_id = auth.uid()
              and author_role = 'client');

drop policy if exists admin_all_messages on public.portal_messages;
create policy admin_all_messages on public.portal_messages for all
  using (public.is_admin()) with check (public.is_admin());

-- Deliberately NO new policies on: audit_events, outreach_contacts,
-- outreach_touches, manual_log, sync_health. In Postgres RLS, no policy =
-- no access for clients. Phase 1 admin policies on those tables are untouched,
-- and clients get no write policy on cases / checklist_items / case_access,
-- so every client write attempt there fails.

-- ---------- Verification ----------
-- A) Structural (run right after applying; all in the SQL editor):
-- 1) RLS on + tables exist:
--    select tablename, rowsecurity from pg_tables
--    where schemaname='public' and tablename in ('case_access','portal_messages');
--    -> both rows, rowsecurity = true.
-- 2) Policy inventory (expect exactly the 7 new policies from this file,
--    alongside the untouched Phase 1 admin_* policies):
--    select tablename, policyname, cmd from pg_policies
--    where schemaname='public' order by tablename, policyname;
--
-- B) Functional (needs two real test users — create them with the Step 8
--    invite action against TEST-002 / TEST-003, grant case_access, then run
--    this impersonation pattern once per user, inside a transaction):
--    begin;
--      set local role authenticated;
--      set local request.jwt.claims =
--        '{"sub":"<TEST-USER-UUID>","role":"authenticated",
--          "app_metadata":{"role":"client"}}';
--      select id from public.cases;              -- only their case(s)
--      select count(*) from public.audit_events; -- 0 (no policy)
--      select count(*) from public.outreach_contacts; -- 0 (no policy)
--      insert into public.portal_messages (case_id, author_id, author_role, body)
--        values ('<THEIR-CASE>', '<TEST-USER-UUID>', 'client', 'test'); -- succeeds
--      -- repeat the insert with another case_id -> must FAIL (RLS).
--      -- repeat with author_role 'admin'        -> must FAIL (check).
--    rollback;
-- 3) Admin regression: as Stefano's admin user, selects on all 7 Phase 1
--    tables return the same counts as before this migration, and the spine
--    sync's next run reports SYNC OK (service role bypasses RLS, unchanged).
