# Forhemit Portal & Backend Activation Runbook

**Owner-gated checklist** for activating the consolidated `forhemit.com` backend, Supabase Auth, Client Portal (`/portal`), Admin Portal Messages (`/admin/messages`), and durable ESOP Partners storage (`/admin/esop-partners`).

None of the steps below are executed automatically by CI or agents. Execute in order when ready to go live.

---

## Step 1 — Merge Code & Deploy Convex
1. Merge **PR #156** (`antigravity/backend-consolidation`) into `rebuild/v3-foundation`.
2. When ready to launch v3, merge **PR #155** (`rebuild/v3-foundation`) into `main`.
   - `convex-deploy.yml` automatically pushes the hardened `packages/convex` functions (`http.ts` auth lock, `requireAdmin` guards, and new `/admin/intake` queries).
3. Verify `ADMIN_TOKEN` is set in **Convex Dashboard → Settings → Environment Variables** (same secret value as Vercel `forhemit-coming` `ADMIN_TOKEN`).

---

## Step 2 — Apply Supabase SQL Migrations (`forhemit-prod` / `ntiowizsdnatiyucnpdd`)

Run each file **in order** inside the **Supabase Dashboard → SQL Editor**:

1. `supabase/005_phase2_auth.sql` — creates `case_access`, `portal_messages`, `has_case_access()`, and 7 RLS policies.
2. `supabase/006_client_safe_views.sql` — creates `client_case_status` and `client_documents_needed` views.
   - **Note (B4):** Before onboarding a real Managed client past Gate 0, confirm the EC checklist item codes for Gates 1–4 (or the 6-gate roadmap) and revise `client_case_status` so gates reflect live `checklist_items.status = 'reviewed'` instead of `false`.
3. `supabase/007_esop_partners.sql` — creates `esop_partners` with identity sequence sync trigger + admin-only RLS.
4. `scripts/supabase/crm-schema.sql` — *(if not already applied)* creates `crm_companies`, `crm_people`, `crm_opportunities`, `crm_notes`.

Verify RLS is active on every new table:
```sql
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
  and tablename in ('case_access', 'portal_messages', 'esop_partners', 'crm_companies', 'crm_people', 'crm_opportunities', 'crm_notes')
order by tablename;
```
Every row must report `rowsecurity = true`.

---

## Step 3 — Configure Supabase Auth (Dashboard → Authentication)
1. **Providers → Email:** Enable magic links / OTP; **disable public sign-ups** ("Allow new users to sign up" = OFF) so accounts remain invite-only.
2. **URL Configuration:**
   - **Site URL:** `https://www.forhemit.com`
   - **Additional Redirect URLs:** `https://www.forhemit.com/auth/callback` (and preview URLs if testing on preview).
3. **Create owner admin user** (if not already created):
   - Create user in Authentication → Users with your `@forhemit.com` email.
   - Set `app_metadata.role = "admin"` via SQL or Admin API:
     ```sql
     update auth.users
     set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
     where email = 'stefano.stokes@forhemit.com';
     ```
   - Enroll **TOTP MFA** on the owner admin account.

---

## Step 4 — Add Public Supabase Env Vars in Vercel (`forhemit-coming`)

In **Vercel → `forhemit-coming` → Settings → Environment Variables** (Production + Preview):
- `NEXT_PUBLIC_SUPABASE_URL` = `https://ntiowizsdnatiyucnpdd.supabase.co`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) = project publishable/anon key

*(Already present on Vercel: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_TOKEN`, `NEXT_PUBLIC_CONVEX_URL`, `RESEND_API_KEY`.)*

Trigger a redeploy after adding the `NEXT_PUBLIC_*` vars so Next.js bakes them into the client bundle.

---

## Step 5 — End-to-End Smoke Verification
1. **Admin dual-auth:** Visit `/login`, sign in with your admin magic link → confirm redirect to `/admin`. Confirm `/admin/intake`, `/admin/messages`, `/admin/client-access`, `/admin/crm`, `/admin/esop-partners`, `/admin/blog` all load cleanly.
2. **ESOP Partners migration:** Open `/admin/esop-partners` in the browser that held your previous `localStorage` records; click **Import to database** once if prompted.
3. **Client invite → portal → reply → revoke loop:**
   - On `/admin/client-access`, invite a test email to `TEST-001`.
   - Sign in as that test email via `/login` → confirm landing on `/portal` showing only `TEST-001`.
   - Post a test message in `/portal` → confirm email alert arrives AND thread appears under **Needs you today** on `/admin` and on `/admin/messages`.
   - Reply from `/admin/messages` → refresh `/portal` and confirm reply appears under **Forhemit**.
   - Click **Revoke** on `/admin/client-access` → refresh `/portal` and confirm access is removed.
4. **Pause legacy Vercel project (optional):** Once `/admin/intake` is confirmed working on `www.forhemit.com`, pause `forhemit-admin-website` (`forhemit.website`) in Vercel.
5. **Retire `ADMIN_TOKEN` (separate later step):** Only after Supabase admin + MFA has been verified in daily use, schedule a separate PR to remove `ADMIN_TOKEN` login from `/admin` (keeping Convex `ADMIN_TOKEN` for server-to-Convex calls).
