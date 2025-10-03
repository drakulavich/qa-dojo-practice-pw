import { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import { User } from "../types/userType";
import { USERS } from "../utils/users";

export class LoginPage extends BasePage {
  private usernameInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;

  constructor(page: Page) {
    super(page);

    this.usernameInput = this.page.locator('[data-test="username"]');
    this.passwordInput = this.page.locator('[data-test="password"]');
    this.loginButton = this.page.locator('[data-test="login-button"]');
  }

  async loginAsUser(user: User) {
    await this.usernameInput.fill(user.username);
    await this.passwordInput.fill(user.password);
    await this.loginButton.click();
  }

  async loginWithUsername(username: string) {
    await this.loginAsUser({
      username: username,
      password: USERS.shared_password,
    });
  }
}
