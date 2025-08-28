import { Locator, Page } from "@playwright/test";

export class RegisterPage {
  private page: Page;
  private usernameInput: Locator;
  private emailInput: Locator;
  private passwordInput: Locator;
  private signUpButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = this.page.locator('input[placeholder="Username"]');
    this.emailInput = this.page.locator('input[placeholder="Email"]');
    this.passwordInput = this.page.locator('input[placeholder="Password"]');
    this.signUpButton = this.page.locator("form button");
  }

  async registerUser(username: string, email: string, password: string) {
    await this.usernameInput.fill(username);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signUpButton.click();
  }
}
