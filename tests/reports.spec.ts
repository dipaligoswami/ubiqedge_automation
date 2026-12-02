import { test, expect } from "../Views/fixtures/auth.fixture";

test("Verify user can generate daily energy report", async ({ viewerPage }) => {
  await viewerPage.goto("/Reports");

  await viewerPage.locator('select[name="reportType"]').selectOption("daily");

  await viewerPage
    .getByRole("button", {
      name: "Generate Report",
    })
    .click();

  await expect(viewerPage.locator("#reportTable")).toBeVisible();

  const reportRows = viewerPage.locator("#reportTable tbody tr");

  await expect(reportRows.first()).toBeVisible();
});

test("Verify energy report granularity", async ({ viewerPage }) => {
  await viewerPage.goto("/Reports");

  const reportTypes = ["hourly", "daily", "monthly"];

  for (const type of reportTypes) {
    await viewerPage.locator('select[name="reportType"]').selectOption(type);

    await viewerPage
      .getByRole("button", {
        name: "Generate Report",
      })
      .click();

    await expect(viewerPage.locator('select[name="reportType"]')).toHaveValue(
      type,
    );

    await expect(viewerPage.locator("#reportTable")).toBeVisible();
  }
});
