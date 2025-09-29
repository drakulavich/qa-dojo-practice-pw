import { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class InventoryPage extends BasePage {
  private inventoryItem: Locator;
  private shoppingCartLink: Locator;

  constructor(page: Page) {
    super(page);

    this.inventoryItem = this.page.locator('[data-test="inventory-item"]');
    this.shoppingCartLink = this.page.locator(
      '[data-test="shopping-cart-link"]'
    );
  }

  async addItemByName(itemName: string) {
    await this.inventoryItem
      .filter({ hasText: itemName })
      .getByRole("button", { name: "Add to cart" })
      .click();
  }

  async openCart() {
    await this.shoppingCartLink.click();
  }
}
