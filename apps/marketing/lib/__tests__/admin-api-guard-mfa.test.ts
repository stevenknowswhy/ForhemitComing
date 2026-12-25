// @vitest-environment node
// F4 regression tests: the admin API guard must reject Supabase admin
// sessions that have not completed MFA, and fail closed when the
// assurance lookup errors or returns empty levels. The Supabase client
// is stubbed; no live Supabase is involved.

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mockState = vi.hoisted(() => ({
  currentLevel: null as string | null,
  nextLevel: null as string | null,
  aalError: false,
  aalEmpty: false,
  role: "admin" as string | undefined,
}));

vi.mock("@supabase/ssr", () => ({
  createServerClient: () => ({
    auth: {
      getUser: async () => ({
        data: {
          user: mockState.role
            ? { app_metadata: { role: mockState.role } }
            : null,
        },
      }),
      mfa: {
        getAuthenticatorAssuranceLevel: async () => {
          if (mockState.aalError) {
            return { data: null, error: new Error("lookup failed") };
          }
          if (mockState.aalEmpty) {
            return { data: { currentLevel: null, nextLevel: null }, error: null };
          }
          return {
            data: {
              currentLevel: mockState.currentLevel,
              nextLevel: mockState.nextLevel,
            },
            error: null,
          };
        },
      },
    },
  }),
}));

import { isAdminRequest } from "../admin-api-guard";

const ORIGINAL_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const ORIGINAL_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const ORIGINAL_TOKEN = process.env.ADMIN_TOKEN;

function adminRequest(): Request {
  return new Request("https://app.test/api/admin/crm/people", {
    headers: { cookie: "sb-test-auth-token=stub-session" },
  });
}

beforeEach(() => {
  process.env.NEXT_PUBLIC_SUPABASE_URL = "https://stub.supabase.co";
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "stub-anon-key";
  delete process.env.ADMIN_TOKEN;
  mockState.role = "admin";
  mockState.aalError = false;
  mockState.aalEmpty = false;
  mockState.currentLevel = null;
  mockState.nextLevel = null;
});

afterEach(() => {
  if (ORIGINAL_URL === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  else process.env.NEXT_PUBLIC_SUPABASE_URL = ORIGINAL_URL;
  if (ORIGINAL_KEY === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  else process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = ORIGINAL_KEY;
  if (ORIGINAL_TOKEN === undefined) delete process.env.ADMIN_TOKEN;
  else process.env.ADMIN_TOKEN = ORIGINAL_TOKEN;
});

describe("admin-api-guard MFA (F4)", () => {
  it("rejects an admin who has not enrolled in MFA (aal1/aal1)", async () => {
    mockState.currentLevel = "aal1";
    mockState.nextLevel = "aal1";
    expect(await isAdminRequest(adminRequest())).toBe(false);
  });

  it("rejects an enrolled admin who has not entered a code (aal1/aal2)", async () => {
    mockState.currentLevel = "aal1";
    mockState.nextLevel = "aal2";
    expect(await isAdminRequest(adminRequest())).toBe(false);
  });

  it("accepts an admin whose session completed MFA (aal2)", async () => {
    mockState.currentLevel = "aal2";
    mockState.nextLevel = "aal2";
    expect(await isAdminRequest(adminRequest())).toBe(true);
  });

  it("fails closed when the assurance lookup errors", async () => {
    mockState.aalError = true;
    expect(await isAdminRequest(adminRequest())).toBe(false);
  });

  it("fails closed when the lookup returns empty levels", async () => {
    mockState.aalEmpty = true;
    expect(await isAdminRequest(adminRequest())).toBe(false);
  });

  it("rejects a non-admin session even at aal2", async () => {
    mockState.role = "client";
    mockState.currentLevel = "aal2";
    mockState.nextLevel = "aal2";
    expect(await isAdminRequest(adminRequest())).toBe(false);
  });
});
