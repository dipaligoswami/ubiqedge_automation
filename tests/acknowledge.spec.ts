import { test, expect } from "@playwright/test";

test("Acknowledge alert from ActionTaker account", async ({ page }) => {
  await page.goto("http://localhost:8080/");
  await page.locator("#usernameInput").fill("actiontaker");
  await page.locator("#passwordInput").fill("Action@123");
  await page.locator("#loginBtn").click();
  await page.waitForTimeout(1000);
  await page.locator('[href="/Alerts"]').first().click();
  await page.locator(".btn-outline-success").first().click();
  await page.locator('[name="acknowledgedBy"]').fill("Dipali");
  await page.locator(".btn-success").click();
  // const viewAllAlerts = page.locator('[href="/Alerts"]').first();
  // await viewAllAlerts.scrollIntoViewIfNeeded();
  // await viewAllAlerts.click();
  await page.waitForTimeout(3000);
});
