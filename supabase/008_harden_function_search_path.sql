-- Forhemit backend — Security Advisor search_path hardening
-- Project: forhemit-prod (ntiowizsdnatiyucnpdd), us-west-1
-- Fixes Supabase Security Advisor lint 0011 (function_search_path_mutable)
-- across trigger helpers and RLS helper functions.
-- Applied 2026-12-13.

alter function public.crm_set_updated_at() set search_path = public, pg_temp;
alter function public.esop_partners_set_updated_at() set search_path = public, pg_temp;
alter function public.esop_partners_sync_id_seq() set search_path = public, pg_temp;
alter function public.has_case_access(cid text) set search_path = public, pg_temp;
alter function public.is_admin() set search_path = public, pg_temp;
