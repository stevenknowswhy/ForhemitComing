// @vitest-environment node
// F4 page gate tests: the middleware admin gate must fail closed when
// the MFA assurance lookup fails or returns empty levels, while still
// routing the known states (challenge owed, enrollment owed) and
// letting completed MFA through. The Supabase session layer is stubbed.

import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest, NextResponse } from "next/server";

const mockSession = vi.hoisted(() => ({
  aal: null as { currentLevel: string | null; nextLevel: string | null } | null,
}));

vi.mock("@/lib/supabase/middleware", () => ({
  updateSession: async () => ({
    response: new NextResponse(),
    user: { app_metadata: { role: "admin" } },
    aal: mockSession.aal,
  }),
}));

import { middleware } from "../../middleware";

function adminPage(path: string): NextRequest {
  return new NextRequest(`https://app.test${path}`);
}

async function redirectPath(path: string): Promise<string | null> {
  const res = await middleware(adminPage(path));
  const location = res.headers.get("location");
  return location ? new URL(location).pathname : null;
}

beforeEach(() => {
  mockSession.aal = null;
  delete process.env.ADMIN_TOKEN;
});

describe("middleware admin MFA gate (F4)", () => {
  it("sends an admin to the challenge page when the lookup fails (aal null)", async () => {
    mockSession.aal = null;
    expect(await redirectPath("/admin/crm")).toBe("/login/mfa");
  });

  it("sends an admin to the challenge page when the lookup returns empty levels", async () => {
    mockSession.aal = { currentLevel: null, nextLevel: null };
    expect(await redirectPath("/admin/crm")).toBe("/login/mfa");
  });

  it("lets an admin with completed MFA through (aal2)", async () => {
    mockSession.aal = { currentLevel: "aal2", nextLevel: "aal2" };
    expect(await redirectPath("/admin/crm")).toBeNull();
  });

  it("routes an unenrolled admin to enrollment, not the challenge page", async () => {
    mockSession.aal = { currentLevel: "aal1", nextLevel: "aal1" };
    expect(await redirectPath("/admin/crm")).toBe("/admin/security");
  });

  it("routes an enrolled admin who owes a code to the challenge page", async () => {
    mockSession.aal = { currentLevel: "aal1", nextLevel: "aal2" };
    expect(await redirectPath("/admin/crm")).toBe("/login/mfa");
  });

  it("keeps the security page reachable when assurance is unknown", async () => {
    mockSession.aal = { currentLevel: null, nextLevel: null };
    expect(await redirectPath("/admin/security")).toBeNull();
  });
});
