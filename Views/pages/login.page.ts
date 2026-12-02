import { Page, Locator, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;
  readonly userMenuBtn: Locator;
  readonly logoutBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator("#usernameInput");
    this.passwordInput = page.locator("#passwordInput");
    this.loginBtn = page.locator("#loginBtn");
    this.userMenuBtn = page.locator("#userMenuBtn");
    this.logoutBtn = page.locator("#logoutBtn");
  }

  async goto() {
    await this.page.goto("/Account/Login");
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginBtn.click();

    await expect(this.userMenuBtn).toBeVisible();
  }

  async logout() {
    await this.userMenuBtn.click();
    await this.logoutBtn.click();

    await expect(this.loginBtn).toBeVisible();
  }
}
