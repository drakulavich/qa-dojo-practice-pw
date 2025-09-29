import { Page } from "@playwright/test";
import { BaseComponent } from "./BaseComponent";
import { ItemLocator } from "./ItemLocator";

export class ProductItemComponent extends BaseComponent {
  locators: ItemLocator = new ItemLocator(this.page);
  productName: string;

  constructor(page: Page, productName: string) {
    super(page);
    this.productName = productName;
  }

  async addToCartByName() {
    await this.locators.getAddToCartButtonByName(this.productName).click();
  }

  async removeFromCartByName() {
    await this.locators.getRemoveButtonByName(this.productName).click();
  }

  async getDescription() {
    return await this.locators
      .getDescriptionLocator(this.productName)
      .textContent();
  }

  async getItemPrice() {
    return await this.locators
      .getItemPriceLocator(this.productName)
      .textContent();
  }
}
