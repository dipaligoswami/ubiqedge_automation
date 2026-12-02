import { test, expect } from "../Views/fixtures/auth.fixture";

test("Verify plant search functionality", async ({ viewerPage }) => {
  await viewerPage.goto("/Plants");

  await viewerPage.locator('input[name="search"]').fill("InvalidPlant12345");

  await viewerPage
    .getByRole("button", {
      name: "Filter",
    })
    .click();

  await expect(viewerPage.getByText("No plants found")).toBeVisible();
});

test("Verify user can view plant details", async ({ viewerPage }) => {
  await viewerPage.goto("/Plants");

  await viewerPage.locator('a[href*="/Plants/Detail/"]').first().click();

  await expect(viewerPage).toHaveURL(/\/Plants\/Detail\/\d+/);

  await expect(viewerPage.locator("#hourlyChart")).toBeVisible();

  await expect(viewerPage.locator("#dailyChart")).toBeVisible();

  await expect(
    viewerPage.getByRole("columnheader", { name: "Serial No." }),
  ).toBeVisible();
});
