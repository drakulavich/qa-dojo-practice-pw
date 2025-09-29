import { expect, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import { CartItemComponent } from "../components/CartItemComponent";

export class CartPage extends BasePage {
  private checkoutButton: Locator;
  cartItemComponent: CartItemComponent;

  constructor(page: Page) {
    super(page);

    this.checkoutButton = this.page.locator('[data-test="checkout"]');
    this.cartItemComponent = new CartItemComponent(page);
  }

  async isItemAdded(itemName: string) {
    await expect(
      this.cartItemComponent.locators.getProductTileByName(itemName)
    ).toBeVisible();
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}
