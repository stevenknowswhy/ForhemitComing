import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const A11Y_ROUTES = [
  "/",
  "/pricing",
  "/free-tools/cost-calculator",
  "/opt-in",
  "/login",
];

test.describe("WCAG 2.1 AA accessibility checks", () => {
  for (const route of A11Y_ROUTES) {
    test(`no critical or serious axe violations on ${route}`, async ({ page }) => {
      await page.goto(route, { waitUntil: "load", timeout: 60000 });
      await page.waitForTimeout(400);

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();

      const blockers = results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious",
      );

      expect(
        blockers,
        `Axe blockers on ${route}:\n${blockers
          .map(
            (b) =>
              `- [${b.impact}] ${b.id}: ${b.help} (${b.nodes.length} nodes: ${b.nodes
                .slice(0, 3)
                .map((n) => n.target.join(" "))
                .join(", ")})`,
          )
          .join("\n")}`,
      ).toEqual([]);
    });
  }
});
