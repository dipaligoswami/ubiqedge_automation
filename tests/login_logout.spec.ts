import { test } from "@playwright/test";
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
