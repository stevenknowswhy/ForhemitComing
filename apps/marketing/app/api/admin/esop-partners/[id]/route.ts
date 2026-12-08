// Admin ESOP Partner item route (B7.3):
//   PATCH  /api/admin/esop-partners/[id] -> update a partner row
//   DELETE /api/admin/esop-partners/[id] -> delete a partner row

import type { PartnerContact } from "@forhemit/shared/features/esop-partners";
import { sbDelete, sbPatch } from "@/app/admin/lib/supabase";
import { isAdminRequest, unauthorizedResponse } from "@/lib/admin-api-guard";
import { type EsopPartnerRow, partnerToRow, rowToPartner } from "../lib";

type RouteContext = { params: Promise<{ id: string }> };

function parseId(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const n = Number(raw);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}

export async function PATCH(request: Request, context: RouteContext) {
  if (!(await isAdminRequest(request))) return unauthorizedResponse();
  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return Response.json({ error: "Invalid partner id" }, { status: 400 });
  }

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
    const row = partnerToRow({ ...(body as PartnerContact), id });
    const updated = await sbPatch<EsopPartnerRow[]>("esop_partners", row, {
      id: `eq.${id}`,
    });
    const first = updated[0];
    if (!first) {
      return Response.json({ error: "Partner not found" }, { status: 404 });
    }
    return Response.json(rowToPartner(first));
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Update failed" },
      { status: 502 }
    );
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  if (!(await isAdminRequest(request))) return unauthorizedResponse();
  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return Response.json({ error: "Invalid partner id" }, { status: 400 });
  }
  try {
    await sbDelete("esop_partners", { id: `eq.${id}` });
    return new Response(null, { status: 204 });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Delete failed" },
      { status: 502 }
    );
  }
}
