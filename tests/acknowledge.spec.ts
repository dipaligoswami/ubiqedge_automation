import { test, expect } from "../Views/fixtures/auth.fixture";

test("Acknowledge Alert as ActionTaker", async ({ actionTakerPage }) => {
  await actionTakerPage.goto("/Alerts");

  await expect(actionTakerPage.locator("#userMenuBtn")).toBeVisible();

  await actionTakerPage.waitForTimeout(1000);
  await actionTakerPage.locator('[href="/Alerts"]').first().click();
  await actionTakerPage.locator(".btn-outline-success").first().click();
  await actionTakerPage.locator('[name="acknowledgedBy"]').fill("Dipali");
  await actionTakerPage.locator(".btn-success").click();
  // const viewAllAlerts = page.locator('[href="/Alerts"]').first();
  // await viewAllAlerts.scrollIntoViewIfNeeded();
  // await viewAllAlerts.click();
});

test("Verify Viewer cannot acknowledge alerts", async ({ viewerPage }) => {
  await viewerPage.goto("/Alerts");

  const acknowledgeButtons = viewerPage
    .locator("#active-alerts-list")
    .getByRole("button", { name: "Acknowledge" });

  await expect(acknowledgeButtons.first()).toBeVisible();

  const count = await acknowledgeButtons.count();

  test.fail(true, "BUG-001: Acknowledge button enabled for Viewer role");

  for (let i = 0; i < count; i++) {
    await expect(acknowledgeButtons.nth(i)).toBeDisabled();
  }
});
