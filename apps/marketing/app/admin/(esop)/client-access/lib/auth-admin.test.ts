import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("auth-admin", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("SUPABASE_URL", "https://example.supabase.co");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-service-role-key");
    vi.stubEnv("RESEND_API_KEY", "re_test_key");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://www.forhemit.com");
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    fetchMock.mockReset();
  });

  it("setUserAppRole merges role into app_metadata without setting email_confirm", async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ id: "user-123" }), { status: 200 }),
    );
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
    const parsed = JSON.parse(String(init.body));
    expect(parsed).toEqual({
      app_metadata: {
        provider: "email",
        role: "client",
      },
    });
    expect("email_confirm" in parsed).toBe(false);
  });

  it("inviteAuthUser creates confirmed user, generates magiclink token_hash, and emails callback link via Resend", async () => {
    fetchMock
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: "user-456",
            email: "founder@company.com",
            app_metadata: { role: "client" },
            user_metadata: { role: "client" },
          }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: "user-456",
            hashed_token: "hash_abc+123",
          }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ id: "email-1" }), { status: 200 }),
      );

    const { inviteAuthUser } = await import("./auth-admin");
    const user = await inviteAuthUser("founder@company.com");

    expect(user.id).toBe("user-456");
    expect(fetchMock).toHaveBeenCalledTimes(3);

    const [createUrl, createInit] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(createUrl).toBe("https://example.supabase.co/auth/v1/admin/users");
    expect(createInit.method).toBe("POST");
    expect(JSON.parse(String(createInit.body))).toEqual({
      email: "founder@company.com",
      email_confirm: true,
      app_metadata: { role: "client" },
      user_metadata: { role: "client" },
    });

    const [linkUrl, linkInit] = fetchMock.mock.calls[1] as [string, RequestInit];
    expect(linkUrl).toBe("https://example.supabase.co/auth/v1/admin/generate_link");
    expect(linkInit.method).toBe("POST");
    expect(JSON.parse(String(linkInit.body))).toEqual({
      type: "magiclink",
      email: "founder@company.com",
    });

    const [resendUrl, resendInit] = fetchMock.mock.calls[2] as [string, RequestInit];
    expect(resendUrl).toBe("https://api.resend.com/emails");
    expect(resendInit.method).toBe("POST");
    const resendBody = JSON.parse(String(resendInit.body));
    expect(resendBody.from).toBe("Forhemit Portal <deals@email.forhemit.com>");
    expect(resendBody.to).toEqual(["founder@company.com"]);
    expect(resendBody.text).toContain(
      "https://www.forhemit.com/auth/callback?token_hash=hash_abc%2B123&type=magiclink",
    );
  });

  it("inviteAuthUser rolls back the created user if Resend fails", async () => {
    fetchMock
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: "user-789",
            email: "bad@company.com",
            app_metadata: { role: "client" },
            user_metadata: { role: "client" },
          }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ hashed_token: "hash_xyz" }), { status: 200 }),
      )
      .mockResolvedValueOnce(new Response("Resend forbidden", { status: 403 }))
      .mockResolvedValueOnce(new Response("{}", { status: 200 }));

    const { inviteAuthUser } = await import("./auth-admin");
    await expect(inviteAuthUser("bad@company.com")).rejects.toThrow(
      "Invite email failed -> 403",
    );

    expect(fetchMock).toHaveBeenCalledTimes(4);
    const [deleteUrl, deleteInit] = fetchMock.mock.calls[3] as [string, RequestInit];
    expect(deleteUrl).toBe("https://example.supabase.co/auth/v1/admin/users/user-789");
    expect(deleteInit.method).toBe("DELETE");
  });
});
