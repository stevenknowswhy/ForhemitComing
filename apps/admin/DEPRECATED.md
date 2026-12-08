# DEPRECATED — `apps/admin` (`forhemit-admin-website`)

**Decision B1 (Option C), approved 2026-12-08:**

`apps/marketing` (`www.forhemit.com`) is the single canonical web application for Forhemit PBC — covering the public site, `/admin` (Supabase spine mirror + OD-13 CRM + ESOP Partners + Convex intake/payments + Blog CMS + Client Access + Portal Messages), and `/portal` (Wave 6 Supabase Auth client portal).

`apps/admin` (`forhemit.website`, Clerk + Ghost + Box) is **frozen and deprecated**:
- Do not add new features or operational dependencies here.
- Do not wire new Vercel environments, Clerk users, or Ghost Postgres tables for this app.
- Kept read-only in the monorepo strictly as a historical reference while remaining operational workflows stabilize on `forhemit.com/admin`, after which `apps/admin` will be deleted in a dedicated cleanup PR.
