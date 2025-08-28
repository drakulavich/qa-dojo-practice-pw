import { expect, Page } from "@playwright/test";

export function LoginPage(page: Page) {
  this.emailInput = page.locator('input[type="email"]');
  this.passwordInput = page.locator('input[type="password"]');
  this.loginButton = page.locator("form button");
  this.errorMessage = page.locator(".error-messages");

  this.loginWithUser = async function (email: string, pass: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(pass);

    await this.loginButton.click();
  };

  this.errorContains = async function (text: string) {
    await expect(this.errorMessage).toContainText(text);
  };
}
