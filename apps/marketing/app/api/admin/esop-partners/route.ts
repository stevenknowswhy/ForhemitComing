// Admin ESOP Partners collection route (B7.3):
//   GET  /api/admin/esop-partners -> list all partners from Supabase
//   POST /api/admin/esop-partners -> create a NEW partner (server allocates ID atomically)
//   PUT  /api/admin/esop-partners -> bulk upsert / import array of partners

import type { PartnerContact } from "@forhemit/shared/features/esop-partners";
import { sbGet, sbPost } from "@/app/admin/lib/supabase";
import { isAdminRequest, unauthorizedResponse } from "@/lib/admin-api-guard";
import {
  type EsopPartnerRow,
  partnerToInsertRow,
  partnerToRow,
  rowToPartner,
} from "./lib";

async function bulkUpsertRows(rows: EsopPartnerRow[]): Promise<EsopPartnerRow[]> {
  if (rows.length === 0) return [];
  const url =
    process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) {
    throw new Error("Supabase env not configured");
  }
  const res = await fetch(`${url}/rest/v1/esop_partners?on_conflict=id`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=representation",
    },
    body: JSON.stringify(rows),
    cache: "no-store",
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Supabase esop_partners -> ${res.status}: ${text.slice(0, 200)}`);
  }
  return (await res.json()) as EsopPartnerRow[];
}

export async function GET(request: Request) {
  if (!(await isAdminRequest(request))) return unauthorizedResponse();
  try {
    const rows = await sbGet<EsopPartnerRow[]>(
      "esop_partners?select=*&order=id.asc"
    );
    return Response.json({ contacts: rows.map(rowToPartner) });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Failed to load partners" },
      { status: 502 }
    );
  }
}

export async function POST(request: Request) {
  if (!(await isAdminRequest(request))) return unauthorizedResponse();
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return Response.json({ error: "Expected a partner object" }, { status: 400 });
  }
  try {
    // Strip client-side ID so Postgres allocates a unique identity ID atomically.
    const row = partnerToInsertRow(body as Partial<PartnerContact>);
    const created = await sbPost<EsopPartnerRow[]>("esop_partners", row);
    const first = created[0];
    if (!first) {
      return Response.json({ error: "Insert returned no row" }, { status: 502 });
    }
    return Response.json(rowToPartner(first), { status: 201 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Create failed";
    return Response.json({ error: message }, { status: 502 });
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminRequest(request))) return unauthorizedResponse();
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const contacts = (body as { contacts?: unknown })?.contacts;
  if (!Array.isArray(contacts)) {
    return Response.json(
      { error: "Expected { contacts: PartnerContact[] }" },
      { status: 400 }
    );
  }
  try {
    const rows = contacts.map((c) => partnerToRow(c as PartnerContact));
    const saved = await bulkUpsertRows(rows);
    return Response.json({ contacts: saved.map(rowToPartner) });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Bulk save failed";
    return Response.json({ error: message }, { status: 400 });
  }
}
