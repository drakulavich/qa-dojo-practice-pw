import { BaseComponent } from "./BaseComponent";
import { ItemLocator } from "./ItemLocator";

export class ProductItemComponent extends BaseComponent {
  locators: ItemLocator = new ItemLocator(this.page);

  async addToCartByName(productName: string) {
    await this.locators.getAddToCartButtonByName(productName).click();
  }

  async removeFromCartByName(productName: string) {
    await this.locators.getRemoveButtonByName(productName).click();
  }

  async getDescription(productName: string) {
    return await this.locators.getDescriptionLocator(productName).textContent();
  }

  async getItemPrice(productName: string) {
    return await this.locators.getItemPriceLocator(productName).textContent();
  }
}
