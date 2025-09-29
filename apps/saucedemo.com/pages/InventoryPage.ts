import { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import { ProductItemComponent } from "../components/ProductItemComponent";

export class InventoryPage extends BasePage {
  private shoppingCartLink: Locator;
  itemComponent: ProductItemComponent;

  constructor(page: Page) {
    super(page);
    this.shoppingCartLink = this.page.locator(
      '[data-test="shopping-cart-link"]'
    );
    this.itemComponent = new ProductItemComponent(page);
  }

  async openCart() {
    await this.shoppingCartLink.click();
  }
}
