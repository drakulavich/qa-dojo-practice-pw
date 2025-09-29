import { BaseComponent } from "./BaseComponent";

export class ProductItemComponent extends BaseComponent {
  getProductTileByName = (productName: string) => {
    return this.page
      .getByRole("link", { name: productName })
      .locator("xpath=/ancestor::*[@data-test='inventory-item']");
  };

  async addToCartByName(productName: string) {
    await this.getProductTileByName(productName)
      .getByRole("button", { name: "Add to cart" })
      .click();
  }

  async removeFromCartByName(productName: string) {
    await this.getProductTileByName(productName)
      .getByRole("button", { name: "Remove" })
      .click();
  }

  async getDescription(productName: string) {
    return await this.getProductTileByName(productName)
      .locator("[data-test='inventory-item-desc']")
      .textContent();
  }

  async getItemPrice(productName: string) {
    return await this.getProductTileByName(productName)
      .locator("[data-test='inventory-item-price']")
      .textContent();
  }
}
