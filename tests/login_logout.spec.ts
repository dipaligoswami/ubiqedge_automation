import { test, expect } from "@playwright/test";
import { LoginPage } from "../Views/pages/login.page";
import { users } from "../Views/test-data/users";

test("Viewer Login and Logout", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login(users.viewer.username, users.viewer.password);

  await loginPage.logout();
});

test("ActionTaker Login and Logout", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login(users.actionTaker.username, users.actionTaker.password);

  await loginPage.logout();
});

test("Verify login with invalid credentials", async ({ page }) => {
  await page.goto("/Account/Login");

  await page.locator("#usernameInput").fill(users.invalidUser.username);
  await page.locator("#passwordInput").fill(users.invalidUser.password);
  await page.locator("#loginBtn").click();

  await expect(page.getByText("Invalid username or password.")).toBeVisible();

  await expect(page.locator("#loginBtn")).toBeVisible();
});

test("Verify unauthorized access without login", async ({ page }) => {
  await page.goto("/Alerts");

  await expect(page).toHaveURL(/\/Account\/Login/);

  await expect(page.locator("#loginBtn")).toBeVisible();
});

test("Verify session invalidation after logout", async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login(
    users.viewer.username,
    users.viewer.password
  );

  await loginPage.logout();

  await page.goto("/Alerts");

  await expect(page).toHaveURL(/\/Account\/Login/);

  await expect(page.locator("#loginBtn")).toBeVisible();

});