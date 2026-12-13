import { expect, test } from "@playwright/test";

const STUB_URL = "http://127.0.0.1:4555";

interface CapturedEmail {
  from: string;
  to: string[];
  subject: string;
  text: string;
}

test.describe("Portal invite & magic-link E2E round-trip (hermetic)", () => {
  test.beforeEach(async ({ request }) => {
    const res = await request.post(`${STUB_URL}/__reset`);
    expect(res.ok()).toBe(true);
  });

  test("admin invite -> magic link email -> /auth/callback -> /portal -> message + SLA alert -> /login redirect -> reused token blocked -> revoke", async ({
    browser,
    page,
    request,
  }) => {
    // 1. Admin signs in via /admin/login and lands on /admin/client-access
    await page.goto("/admin/login?next=%2Fadmin%2Fclient-access");
    await page.locator('input[name="password"]').fill("e2e-admin-secret-token");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page).toHaveURL(/\/admin\/client-access$/);

    // 2. Admin invites founder@acme-test.com to TEST-001
    await page.locator('input[name="email"]').fill("founder@acme-test.com");
    await page.locator('select[name="case_id"]').selectOption("TEST-001");
    await page
      .getByRole("button", { name: "Send invite & grant access" })
      .click();
    await expect(page.getByRole("status")).toContainText(
      "Invite sent to founder@acme-test.com",
    );

    // 3. Inspect captured invite email & extract callback magic link
    const inboxRes1 = await request.get(`${STUB_URL}/__inbox`);
    expect(inboxRes1.ok()).toBe(true);
    const { emails: emails1 } = (await inboxRes1.json()) as {
      emails: CapturedEmail[];
    };
    expect(emails1).toHaveLength(1);
    const inviteEmail = emails1[0]!;
    expect(inviteEmail.from).toBe("Forhemit Portal <deals@email.forhemit.com>");
    expect(inviteEmail.to).toEqual(["founder@acme-test.com"]);

    const linkMatch = inviteEmail.text.match(
      /http:\/\/localhost:3001\/auth\/callback\?token_hash=[^\s]+/,
    );
    expect(linkMatch).not.toBeNull();
    const magicLinkUrl = linkMatch![0];

    // 4. Client opens magic link in a fresh browser context -> lands on /portal
    const clientContext = await browser.newContext();
    const replayContext = await browser.newContext();
    try {
      const clientPage = await clientContext.newPage();
      await clientPage.goto(magicLinkUrl);
      await expect(clientPage).toHaveURL(/\/portal$/);
      await expect(clientPage.locator("h1.portal-h1")).toContainText(
        "Acme Manufacturing",
      );
      await expect(clientPage.locator(".portal-docs")).toContainText(
        "Last 3 years financial statements",
      );

      // 5. Client posts message -> rendered in thread + triggers confidentiality-safe SLA alert
      const clientMessage = "Checking in on Gate 1 timeline";
      await clientPage.locator("#portal-message-body").fill(clientMessage);
      await clientPage.getByRole("button", { name: "Send message" }).click();
      await expect(clientPage.locator(".portal-thread")).toContainText(
        clientMessage,
      );

      const inboxRes2 = await request.get(`${STUB_URL}/__inbox`);
      expect(inboxRes2.ok()).toBe(true);
      const { emails: emails2 } = (await inboxRes2.json()) as {
        emails: CapturedEmail[];
      };
      expect(emails2).toHaveLength(2);
      const alertEmail = emails2[1]!;
      expect(alertEmail.subject).toContain("TEST-001");
      expect(alertEmail.to).toContain("stefano.stokes@forhemit.com");
      expect(alertEmail.to).toContain("ah-yeon-94103@muse.ai");
      expect(alertEmail.text).not.toContain(clientMessage);

      // 6. Returning visit to /login auto-redirects signed-in client straight to /portal
      await clientPage.goto("/login");
      await expect(clientPage).toHaveURL(/\/portal$/);

      // 7. Replaying the single-use magic link in another fresh context redirects to /login?notice=link-expired
      const replayPage = await replayContext.newPage();
      await replayPage.goto(magicLinkUrl);
      await expect(replayPage).toHaveURL(/\/login\?notice=link-expired$/);

      // 8. Admin revokes access -> client sees neutral "No case is linked" state on /portal
      await page.reload();
      const row = page.locator("tr", { hasText: "founder@acme-test.com" });
      await expect(row).toBeVisible();
      await row.getByRole("button", { name: "Revoke" }).click();
      await row.getByRole("button", { name: "Confirm revoke" }).click();
      await expect(row).toHaveCount(0);
      await expect(page.locator("body")).toContainText(
        "No client access granted yet.",
      );

      await clientPage.reload();
      await expect(clientPage.locator("body")).toContainText(
        "No case is linked to your account yet.",
      );
    } finally {
      await clientContext.close();
      await replayContext.close();
    }
  });
});
