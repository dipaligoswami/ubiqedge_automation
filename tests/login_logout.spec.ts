import { test, expect } from '@playwright/test';

test('Viewer Login and Logout', async ({ page }) => {
  await page.goto('http://localhost:8080/');
  await page.locator('#usernameInput').fill('viewer');
  await page.locator('#passwordInput').fill('Viewer@123');
  await page.locator('#loginBtn').click();
  await page.waitForTimeout(1000);
  await page.locator('#userMenuBtn').click();
  await page.locator('#logoutBtn').click();
  await page.waitForTimeout(1000);
});

test('ActionTaker Login and Logout', async ({ page }) => {
  await page.goto('http://localhost:8080/');
  await page.locator('#usernameInput').fill('actiontaker');
  await page.locator('#passwordInput').fill('Action@123');
  await page.locator('#loginBtn').click();
  await page.waitForTimeout(1000);
  await page.locator('#userMenuBtn').click();
  await page.locator('#logoutBtn').click();
  await page.waitForTimeout(1000);
});
