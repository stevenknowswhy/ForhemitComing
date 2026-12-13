import { expect, test } from "@playwright/test";

test.describe("Live production synthetic checks (read-only)", () => {
  test("health endpoint and private API auth boundaries stay healthy", async ({
    request,
  }) => {
    const healthRes = await request.get("/api/health");
    expect(healthRes.status()).toBe(200);
    const health = (await healthRes.json()) as {
      status?: string;
      convexConfigured?: boolean;
    };
    expect(health.status).toBe("healthy");
    expect(health.convexConfigured).toBe(true);

    const partnersRes = await request.get("/api/admin/esop-partners");
    expect(partnersRes.status()).toBe(401);

    const portalMsgRes = await request.post("/api/portal/messages", {
      data: { case_id: "SYNTH-000", body: "synthetic boundary check" },
    });
    expect(portalMsgRes.status()).toBe(401);

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
  });

  test("homepage renders main content and consent banner with zero runtime errors", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/", { waitUntil: "load" });
    await expect(page.locator("main")).toBeVisible();
    await expect(
      page.getByRole("region", { name: "Analytics consent" }),
    ).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test("pricing FeeEstimator updates tiers accurately with zero runtime errors", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/pricing", { waitUntil: "load" });
    const feeSection = page.locator('[data-module="fee-estimator"]');
    await expect(feeSection).toBeVisible();

    await feeSection.getByRole("button", { name: "$3M", exact: true }).click();
    await expect(feeSection).toContainText("$75,000");

    await feeSection.getByRole("button", { name: "$5M", exact: true }).click();
    await expect(feeSection).toContainText("$100,000");

    await feeSection.getByRole("button", { name: "$12M", exact: true }).click();
    await expect(feeSection).toContainText("$125,000");

    expect(pageErrors).toEqual([]);
  });

  test("cost calculator completes the 5-gate wizard with zero runtime errors", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/free-tools/cost-calculator", { waitUntil: "load" });
    const rejectConsent = page.getByRole("button", { name: "Reject" });
    if (await rejectConsent.isVisible()) {
      await rejectConsent.click();
    }

    for (let gate = 2; gate <= 5; gate++) {
      await page.getByRole("button", { name: "Continue" }).click();
      await expect(page.locator(".pstep")).toContainText(`Gate ${gate} of 5`);
    }

    await page
      .getByRole("button", { name: /See My 3 Exit Estimates/i })
      .click();

    await expect(
      page
        .getByRole("region", { name: "Key value and savings highlights" })
        .or(page.getByLabel("Key value and savings highlights")),
    ).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test("login, callback expiry notice, auth gates, and legacy redirects hold in production", async ({
    page,
  }) => {
    await page.goto("/login", { waitUntil: "load" });
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator("body")).not.toContainText("not configured");

    await page.goto("/portal");
    await expect(page).toHaveURL(/\/login$/);

    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);

    await page.goto(
      "/auth/callback?token_hash=invalid_synthetic_probe&type=magiclink",
    );
    await expect(page).toHaveURL(/\/login\?notice=link-expired/);

    await page.goto("/signal-os");
    await expect(page).toHaveURL(/\/contact$/);
  });
});
