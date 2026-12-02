import { test as base, Page } from "@playwright/test";

type AuthFixtures = {
  viewerPage: Page;
  actionTakerPage: Page;
};

export const test = base.extend<AuthFixtures>({
  viewerPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: "playwright/.auth/viewer.json",
      baseURL: "http://localhost:8080",
    });

    try {
      const page = await context.newPage();
      await use(page);
    } finally {
      await context.close();
    }
  },

  actionTakerPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: "playwright/.auth/actiontaker.json",
      baseURL: "http://localhost:8080",
    });

    try {
      const page = await context.newPage();
      await use(page);
    } finally {
      await context.close();
    }
  },
});

export { expect } from "@playwright/test";
