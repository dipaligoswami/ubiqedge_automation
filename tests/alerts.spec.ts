import { test, expect } from "../Views/fixtures/auth.fixture";

test("Verify alert severity filter", async ({ viewerPage }) => {
  await viewerPage.goto("/Alerts");

  await viewerPage
    .locator('select[name="severity"]')
    .selectOption("Critical");

  await viewerPage
    .getByRole("button", { name: "Filter" })
    .click();

  const severityBadges = viewerPage.locator(
    "#active-alerts-list .badge"
  );

  await expect(severityBadges.first()).toBeVisible();

  const count = await severityBadges.count();

  for (let i = 0; i < count; i++) {
    await expect(severityBadges.nth(i)).toHaveText("Critical");
  }
});