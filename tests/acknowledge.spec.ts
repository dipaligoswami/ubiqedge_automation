import { test, expect } from "../Views/fixtures/auth.fixture";

test("Acknowledge Alert as ActionTaker", async ({
  actionTakerPage,
}) => {
  await actionTakerPage.goto("/Alerts");

  await expect(
    actionTakerPage.locator("#userMenuBtn")
  ).toBeVisible();

  // Add your existing acknowledge steps here.
});