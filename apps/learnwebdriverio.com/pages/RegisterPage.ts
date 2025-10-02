import { Locator, Page } from "@playwright/test";
import { User } from "../utils/randomData";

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

  async registerUser(user: User) {
    await this.usernameInput.fill(user.username);
    await this.emailInput.fill(user.email);
    await this.passwordInput.fill(user.password);
    await this.signUpButton.click();
  }
}
