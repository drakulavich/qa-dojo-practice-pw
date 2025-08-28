import { expect, Page } from "@playwright/test";

export function MainPage(page: Page) {
  this.loginLink = page.locator('a[href="/login"]');
  this.editorLink = page.locator('a[href="/editor"]');
  this.headerMenu = page.locator("#app");

  this.openLoginPage = async function () {
    await this.loginLink.click();
  };

  this.openEditor = async function () {
    await this.editorLink.click();
  };

  this.checkUsernameVisible = async function (username: string) {
    await expect(this.headerMenu).toContainText(username);
  };
}
