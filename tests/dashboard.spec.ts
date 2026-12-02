import { test, expect } from "../Views/fixtures/auth.fixture";

test("Verify Viewer can access Fleet Dashboard", async ({ viewerPage }) => {
  await viewerPage.goto("/");

  await expect(
    viewerPage.getByRole("heading", { name: "Fleet Dashboard" }),
  ).toBeVisible();

  await expect(viewerPage.locator("#hourlyChart")).toBeVisible();

  await expect(viewerPage.locator("#lastUpdated")).toBeVisible();
});
