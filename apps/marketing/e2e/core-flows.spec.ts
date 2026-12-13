import { expect, test } from "@playwright/test";

test.describe("Core user journeys & security boundaries", () => {
  test("consent banner persists Reject -> Cookie Settings -> Accept across reloads", async ({
    page,
  }) => {
    await page.goto("/");
    const banner = page.getByRole("region", { name: "Analytics consent" });
    await expect(banner).toBeVisible();

    await banner.getByRole("button", { name: "Reject" }).click();
    await expect(banner).toBeHidden();

    await page.reload();
    await expect(page.getByRole("region", { name: "Analytics consent" })).toHaveCount(0);

    await page.getByRole("button", { name: "Cookie Settings" }).click();
    await expect(page.getByRole("region", { name: "Analytics consent" })).toBeVisible();

    await page
      .getByRole("region", { name: "Analytics consent" })
      .getByRole("button", { name: "Accept" })
      .click();
    await expect(page.getByRole("region", { name: "Analytics consent" })).toBeHidden();

    await page.reload();
    await expect(page.getByRole("region", { name: "Analytics consent" })).toHaveCount(0);
  });

  test("pricing FeeEstimator updates tiers and PricingTabs switches panels", async ({
    page,
  }) => {
    await page.goto("/pricing");

    const feeSection = page.locator('[data-module="fee-estimator"]');
    await expect(feeSection).toBeVisible();

    await feeSection.getByRole("button", { name: "$3M", exact: true }).click();
    await expect(feeSection).toContainText("$75,000");

    await feeSection.getByRole("button", { name: "$5M", exact: true }).click();
    await expect(feeSection).toContainText("$100,000");

    await feeSection.getByRole("button", { name: "$12M", exact: true }).click();
    await expect(feeSection).toContainText("$125,000");

    const fullFeeTab = page.getByRole("tab", { name: "Full fee picture" });
    await fullFeeTab.click();
    await expect(fullFeeTab).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByRole("heading", {
        name: "What a traditional sale charges — and what an ESOP charges",
      }),
    ).toBeVisible();
  });

  test("cost calculator completes 5-gate wizard, opens Sources, and switches closing tabs cleanly", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/free-tools/cost-calculator");

    const rejectConsent = page.getByRole("button", { name: "Reject" });
    if (await rejectConsent.isVisible()) {
      await rejectConsent.click();
    }

    // Step 1 -> 5
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.locator(".pstep")).toContainText("Gate 2 of 5");

    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.locator(".pstep")).toContainText("Gate 3 of 5");

    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.locator(".pstep")).toContainText("Gate 4 of 5");

    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.locator(".pstep")).toContainText("Gate 5 of 5");

    await page.getByRole("button", { name: /See My 3 Exit Estimates/i }).click();

    await expect(
      page.getByRole("region", { name: "Key value and savings highlights" }).or(
        page.getByLabel("Key value and savings highlights"),
      ),
    ).toBeVisible();

    // Methodology drawer toggle
    const sourcesBtn = page.getByRole("button", { name: /About these estimates/i });
    await sourcesBtn.click();
    await expect(page.getByRole("region", { name: "Methodology and sources" })).toBeVisible();
    await page.getByRole("button", { name: "Close methodology notes" }).click();
    await expect(page.getByRole("region", { name: "Methodology and sources" })).toHaveCount(0);

    // Tab switching
    const tradTab = page.getByRole("tab", { name: /Traditional/i });
    await tradTab.click();
    await expect(tradTab).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#calc-panel-trad")).toBeVisible();

    const buyerTab = page.getByRole("tab", { name: /Buyer \/ PE/i });
    await buyerTab.click();
    await expect(buyerTab).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#calc-panel-sale")).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test("opt-in validates email and 10-digit SMS phone before submission", async ({
    page,
  }) => {
    await page.goto("/opt-in");

    await page.locator("#email").fill("not-an-email");
    await page.getByRole("button", { name: "Update Preferences" }).click();
    await expect(page.locator("#opt-in-form-error")).toContainText("valid email");

    await page.locator("#email").fill("owner@company.com");
    await page.locator("label[for='consent-marketing-sms']").click();
    await page.locator("#phone").fill("510405");
    await page.getByRole("button", { name: "Update Preferences" }).click();
    await expect(page.locator("#opt-in-form-error")).toContainText("10-digit phone");
  });

  test("auth, API, and redirect boundaries remain enforced", async ({
    page,
    request,
  }) => {
    await page.goto("/portal");
    await expect(page).toHaveURL(/\/login$/);

    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);

    const apiRes = await request.get("/api/admin/esop-partners");
    expect(apiRes.status()).toBe(401);

    await page.goto("/signal-os");
    await expect(page).toHaveURL(/\/contact$/);
  });
});
