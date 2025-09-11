import { expect, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckoutPage extends BasePage {
  private firstNameInput: Locator;
  private lastNameInput: Locator;
  private zipInput: Locator;
  private continueButton: Locator;
  private finishButton: Locator;
  private inventoryItemName: Locator;
  private completeHeader: Locator;

  constructor(page: Page) {
    super(page);

    this.firstNameInput = this.page.locator('[data-test="firstName"]');
    this.lastNameInput = this.page.locator('[data-test="lastName"]');
    this.zipInput = this.page.locator('[data-test="postalCode"]');
    this.continueButton = this.page.locator('[data-test="continue"]');
    this.finishButton = this.page.locator('[data-test="finish"]');
    this.inventoryItemName = this.page.locator(
      '[data-test="inventory-item-name"]'
    );
    this.completeHeader = this.page.locator('[data-test="complete-header"]');
  }

  async addFirstName(value: string) {
    await this.firstNameInput.fill(value);
  }

  async addLastName(value: string) {
    await this.lastNameInput.fill(value);
  }

  async addZip(value: string) {
    await this.zipInput.fill(value);
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async clickFinish() {
    await this.finishButton.click();
  }

  async isItemAdded(itemName: string) {
    await expect(this.inventoryItemName.getByText(itemName)).toBeVisible();
  }

  async completeMessageContains(text: string) {
    await expect(this.completeHeader).toContainText(text);
  }
}
