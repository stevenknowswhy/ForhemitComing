-- Forhemit backend — ESOP Partners persistence (B7.3)
-- Project: forhemit-prod (ntiowizsdnatiyucnpdd), us-west-1
-- Replaces browser localStorage persistence in /admin/esop-partners with
-- durable Postgres storage in Supabase.
--
-- STATUS: FINAL — repo artifact only; NOT applied to any database.
-- Apply once in the Supabase SQL editor when ready.
--
-- Access: RLS enabled with admin-only policy (matching 005_phase2_auth.sql).
-- Server routes in apps/marketing/app/api/admin/esop-partners/** use the
-- server-only service-role client after verifying the admin session. No anon
-- or client portal access is granted.

create or replace function public.esop_partners_set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.esop_partners (
  id           integer primary key,
  first_name   text not null default '',
  last_name    text not null default '',
  firm         text not null default '',
  partner_type text not null default 'Other'
               check (partner_type in (
                 'Lender',
                 'Attorney',
                 'CPA',
                 'Administrator',
                 'Appraiser',
                 'Trustee',
                 'Financial Advisor',
                 'Other'
               )),
  email        text not null default '',
  phone        text not null default '',
  states       text[] not null default '{}',
  stage        text not null default 'prospect'
               check (stage in ('prospect', 'introduced', 'active', 'preferred', 'dormant')),
  last_contact text not null default '',
  notes        text not null default '',
  preferred    boolean not null default false,
  journey      jsonb not null default '{}'::jsonb,
  notes_log    jsonb not null default '[]'::jsonb,
  activities   jsonb not null default '[]'::jsonb,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists esop_partners_stage_idx on public.esop_partners (stage);
create index if not exists esop_partners_type_idx  on public.esop_partners (partner_type);

drop trigger if exists esop_partners_set_updated_at on public.esop_partners;
create trigger esop_partners_set_updated_at
  before update on public.esop_partners
  for each row execute function public.esop_partners_set_updated_at();

alter table public.esop_partners enable row level security;

drop policy if exists admin_all_esop_partners on public.esop_partners;
create policy admin_all_esop_partners on public.esop_partners for all
  using (public.is_admin()) with check (public.is_admin());
