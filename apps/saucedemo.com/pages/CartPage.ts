import { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import { CartItemComponent } from "../components/CartItemComponent";

export class CartPage extends BasePage {
  private checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.checkoutButton = this.page.locator('[data-test="checkout"]');
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }

  getCartItem(productName: string) {
    return new CartItemComponent(this.page, productName);
  }
}
