import { test as setup } from "@playwright/test";
import { LoginPage } from "../Views/pages/login.page";
import { users } from "../Views/test-data/users";
import { mkdirSync } from "node:fs";

const viewerAuthFile = "playwright/.auth/viewer.json";
const actionTakerAuthFile = "playwright/.auth/actiontaker.json";

setup.setTimeout(60000);

setup.beforeAll(() => {
  mkdirSync("playwright/.auth", { recursive: true });
});

setup("Authenticate as Viewer", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await setup.step("Navigate to login page", async () => {
    await loginPage.goto();
  });

  await setup.step("Login as Viewer", async () => {
    await loginPage.login(users.viewer.username, users.viewer.password);
  });

  await setup.step("Save Viewer authentication state", async () => {
    await page.context().storageState({
      path: viewerAuthFile,
    });
  });
});

setup("Authenticate as ActionTaker", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await setup.step("Navigate to login page", async () => {
    await loginPage.goto();
  });

  await setup.step("Login as ActionTaker", async () => {
    await loginPage.login(
      users.actionTaker.username,
      users.actionTaker.password,
    );
  });

  await setup.step("Save ActionTaker authentication state", async () => {
    await page.context().storageState({
      path: actionTakerAuthFile,
    });
  });
});
