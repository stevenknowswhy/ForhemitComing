// @vitest-environment node
// Route tests for /api/admin/esop-partners (B7.3).

import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { signAdminSession } from "@/lib/admin-session";

vi.hoisted(() => {
  process.env.ADMIN_TOKEN = "test-admin-token";
  process.env.SUPABASE_URL = "https://stub.supabase.co";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "stub-key";
});

import { GET, POST, PUT } from "./route";
import { DELETE, PATCH } from "./[id]/route";

let sessionCookie: string;

beforeAll(async () => {
  sessionCookie = await signAdminSession(process.env.ADMIN_TOKEN!);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function authedRequest(url: string, init: RequestInit = {}): Request {
  const headers = new Headers(init.headers);
  headers.set("cookie", `forhemit_admin_sess=${sessionCookie}`);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  return new Request(url, { ...init, headers });
}

describe("esop-partners admin API guard", () => {
  it("rejects unauthenticated GET, POST, PUT, PATCH, DELETE with 401", async () => {
    const r1 = await GET(new Request("https://app.test/api/admin/esop-partners"));
    expect(r1.status).toBe(401);

    const r2 = await POST(
      new Request("https://app.test/api/admin/esop-partners", {
        method: "POST",
        body: JSON.stringify({ id: 1, first: "A" }),
      })
    );
    expect(r2.status).toBe(401);

    const r3 = await PUT(
      new Request("https://app.test/api/admin/esop-partners", {
        method: "PUT",
        body: JSON.stringify({ contacts: [] }),
      })
    );
    expect(r3.status).toBe(401);

    const r4 = await PATCH(
      new Request("https://app.test/api/admin/esop-partners/1", {
        method: "PATCH",
        body: JSON.stringify({ first: "B" }),
      }),
      { params: Promise.resolve({ id: "1" }) }
    );
    expect(r4.status).toBe(401);

    const r5 = await DELETE(
      new Request("https://app.test/api/admin/esop-partners/1", {
        method: "DELETE",
      }),
      { params: Promise.resolve({ id: "1" }) }
    );
    expect(r5.status).toBe(401);
  });
});

describe("esop-partners CRUD", () => {
  const sampleRow = {
    id: 1,
    first_name: "Elena",
    last_name: "Vance",
    firm: "Vance Advisory",
    partner_type: "Trustee",
    email: "elena@vance.test",
    phone: "555-0100",
    states: ["CA"],
    stage: "active",
    last_contact: "2026-12-01",
    notes: "Strong ESOP trustee",
    preferred: true,
    journey: { s1: { status: "done", date: "2026-11-15" } },
    notes_log: [{ id: "n1", text: "Intro call", ts: "2026-11-15" }],
    activities: [],
  };

  it("GET lists partners serialized to PartnerContact shape", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify([sampleRow]), { status: 200 })
      )
    );

    const res = await GET(
      authedRequest("https://app.test/api/admin/esop-partners")
    );
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.contacts).toHaveLength(1);
    expect(body.contacts[0]).toMatchObject({
      id: 1,
      first: "Elena",
      last: "Vance",
      firm: "Vance Advisory",
      type: "Trustee",
      preferred: true,
    });
  });

  it("POST creates a new partner with server-allocated ID (strips client ID)", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify([{ ...sampleRow, id: 42 }]), { status: 201 })
      );
    vi.stubGlobal("fetch", fetchMock);

    const res = await POST(
      authedRequest("https://app.test/api/admin/esop-partners", {
        method: "POST",
        body: JSON.stringify({
          id: 999,
          first: "Elena",
          last: "Vance",
          firm: "Vance Advisory",
          type: "Trustee",
          email: "elena@vance.test",
          phone: "555-0100",
          states: ["CA"],
          stage: "active",
          lastContact: "2026-12-01",
          notes: "Strong ESOP trustee",
          preferred: true,
          journey: {},
          notes_log: [],
          activities: [],
        }),
      })
    );
    expect(res.status).toBe(201);
    const created = await res.json();
    expect(created.id).toBe(42);
    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toContain("/rest/v1/esop_partners");
    expect(String(url)).not.toContain("on_conflict");
    const sent = JSON.parse(String(init.body));
    expect(sent).not.toHaveProperty("id");
  });

  it("PATCH updates an existing partner by id", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify([{ ...sampleRow, firm: "Updated Firm" }]), {
          status: 200,
        })
      );
    vi.stubGlobal("fetch", fetchMock);

    const res = await PATCH(
      authedRequest("https://app.test/api/admin/esop-partners/1", {
        method: "PATCH",
        body: JSON.stringify({
          first: "Elena",
          last: "Vance",
          firm: "Updated Firm",
          type: "Trustee",
          email: "elena@vance.test",
          phone: "555-0100",
          states: ["CA"],
          stage: "active",
          lastContact: "2026-12-01",
          notes: "Strong ESOP trustee",
          preferred: true,
          journey: {},
          notes_log: [],
          activities: [],
        }),
      }),
      { params: Promise.resolve({ id: "1" }) }
    );
    expect(res.status).toBe(200);
    const updated = await res.json();
    expect(updated.firm).toBe("Updated Firm");
  });

  it("DELETE removes a partner and returns 204", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(null, { status: 204 }))
    );

    const res = await DELETE(
      authedRequest("https://app.test/api/admin/esop-partners/1", {
        method: "DELETE",
      }),
      { params: Promise.resolve({ id: "1" }) }
    );
    expect(res.status).toBe(204);
  });

  it("rejects non-numeric partner id on PATCH/DELETE with 400", async () => {
    const res = await DELETE(
      authedRequest("https://app.test/api/admin/esop-partners/not-a-number", {
        method: "DELETE",
      }),
      { params: Promise.resolve({ id: "not-a-number" }) }
    );
    expect(res.status).toBe(400);
  });
});
