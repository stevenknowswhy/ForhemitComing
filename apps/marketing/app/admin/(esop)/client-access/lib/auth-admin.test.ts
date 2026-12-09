import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("auth-admin setUserAppRole", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("SUPABASE_URL", "https://example.supabase.co");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-service-role-key");
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ id: "user-1" }), { status: 200 }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    fetchMock.mockReset();
  });

  it("confirms email and merges role into app_metadata", async () => {
    const { setUserAppRole } = await import("./auth-admin");

    await setUserAppRole(
      {
        id: "user-123",
        email: "client@company.com",
        app_metadata: { provider: "email" },
        user_metadata: null,
      },
      "client",
    );

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://example.supabase.co/auth/v1/admin/users/user-123");
    expect(init.method).toBe("PUT");
    expect(JSON.parse(String(init.body))).toEqual({
      email_confirm: true,
      app_metadata: {
        provider: "email",
        role: "client",
      },
    });
  });
});
