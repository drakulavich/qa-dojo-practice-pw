import { BaseComponent } from "./BaseComponent";
import { ItemLocator } from "./ItemLocator";

export class CartItemComponent extends BaseComponent {
  locators: ItemLocator = new ItemLocator(this.page);
  productName: string;

  constructor(page: Page, productName: string) {
    super(page);
    this.productName = productName;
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
