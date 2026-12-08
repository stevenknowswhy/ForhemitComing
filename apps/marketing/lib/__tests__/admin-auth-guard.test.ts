// @vitest-environment node
// Unit tests for B3/B7 admin API auth guard (fail-closed + HMAC cookie).

import { afterEach, describe, expect, it } from "vitest";
import { isAdminRequest, readAdminCookie } from "../admin-api-guard";
import { signAdminSession } from "../admin-session";

const ORIGINAL_TOKEN = process.env.ADMIN_TOKEN;
const ORIGINAL_SB_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const ORIGINAL_SB_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

afterEach(() => {
  if (ORIGINAL_TOKEN === undefined) delete process.env.ADMIN_TOKEN;
  else process.env.ADMIN_TOKEN = ORIGINAL_TOKEN;
  if (ORIGINAL_SB_URL === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  else process.env.NEXT_PUBLIC_SUPABASE_URL = ORIGINAL_SB_URL;
  if (ORIGINAL_SB_KEY === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  else process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = ORIGINAL_SB_KEY;
});

describe("admin-api-guard", () => {
  it("fails closed when ADMIN_TOKEN is unset and no Supabase config exists", async () => {
    delete process.env.ADMIN_TOKEN;
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    const req = new Request("https://app.test/api/admin/crm/people");
    expect(await isAdminRequest(req)).toBe(false);
  });

  it("accepts a valid signed ADMIN_TOKEN session cookie", async () => {
    process.env.ADMIN_TOKEN = "super-secret-token";
    const cookie = await signAdminSession("super-secret-token");
    const req = new Request("https://app.test/api/admin/crm/people", {
      headers: { cookie: `other=1; forhemit_admin_sess=${cookie}; foo=bar` },
    });
    expect(readAdminCookie(req)).toBe(cookie);
    expect(await isAdminRequest(req)).toBe(true);
  });

  it("rejects tampered cookies", async () => {
    process.env.ADMIN_TOKEN = "super-secret-token";
    const req = new Request("https://app.test/api/admin/crm/people", {
      headers: { cookie: "forhemit_admin_sess=tampered-value" },
    });
    expect(await isAdminRequest(req)).toBe(false);
  });
});
