import { test, expect } from "@playwright/test";

test("Viewer Login and Logout", async ({ page }) => {
  await page.goto("/");
  await page.locator("#usernameInput").fill("viewer");
  await page.locator("#passwordInput").fill("Viewer@123");
  await page.locator("#loginBtn").click();

  await expect(page.locator("#userMenuBtn")).toBeVisible();

  await page.locator("#userMenuBtn").click();
  await page.locator("#logoutBtn").click();

  await expect(page.locator("#loginBtn")).toBeVisible();
});

test("ActionTaker Login and Logout", async ({ page }) => {
  await page.goto("/");
  await page.locator("#usernameInput").fill("actiontaker");
  await page.locator("#passwordInput").fill("Action@123");
  await page.locator("#loginBtn").click();

  await expect(page.locator("#userMenuBtn")).toBeVisible();

  await page.locator("#userMenuBtn").click();
  await page.locator("#logoutBtn").click();

  await expect(page.locator("#loginBtn")).toBeVisible();
});
