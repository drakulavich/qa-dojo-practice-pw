import { expect, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {
  private inventoryItemName: Locator;
  private checkoutButton: Locator;

  constructor(page: Page) {
    super(page);

    this.inventoryItemName = this.page.locator(
      '[data-test="inventory-item-name"]'
    );
    this.checkoutButton = this.page.locator('[data-test="checkout"]');
  }

  async isItemAdded(itemName: string) {
    await expect(this.inventoryItemName.getByText(itemName)).toBeVisible();
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}
