import { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import { ProductItemComponent } from "../components/ProductItemComponent";

export class InventoryPage extends BasePage {
  private shoppingCartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.shoppingCartLink = this.page.locator(
      '[data-test="shopping-cart-link"]'
    );
  }

  async openCart() {
    await this.shoppingCartLink.click();
  }

  getProductItem(productName: string) {
    return new ProductItemComponent(this.page, productName);
  }
}
