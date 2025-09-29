import { Page } from "@playwright/test";

export class ItemLocator {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  getProductTileByName = (productName: string) =>
    this.page
      .getByRole("link", { name: productName })
      .locator("xpath=/ancestor::*[@data-test='inventory-item']");

  getAddToCartButtonByName = (productName: string) =>
    this.getProductTileByName(productName).getByRole("button", {
      name: "Add to cart",
    });

  getRemoveButtonByName = (productName: string) =>
    this.getProductTileByName(productName).getByRole("button", {
      name: "Remove",
    });

  getDescriptionLocator = (productName: string) =>
    this.getProductTileByName(productName).locator(
      "[data-test='inventory-item-desc']"
    );

  getItemPriceLocator = (productName: string) =>
    this.getProductTileByName(productName).locator(
      "[data-test='inventory-item-price']"
    );
}
