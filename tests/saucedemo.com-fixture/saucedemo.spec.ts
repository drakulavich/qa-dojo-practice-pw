import { test } from "./fixtures/baseFixture";
import { randomShippingInfo } from "../../apps/saucedemo.com/utils/randomData";
import { User } from "../../apps/saucedemo.com/types/userType";
import { expect } from "@playwright/test";
import { USERS } from "../../apps/saucedemo.com/utils/users";

test(
  "SA-011 Sign in and add item to the cart",
  { tag: "@purchase" },
  async ({ pageManager, users }) => {
    const user: User = {
      username: users.standard_user,
      password: users.shared_password,
    };

    const itemName = "Sauce Labs Backpack";
    const item = pageManager.inventoryPage.getProductItem(itemName);
    const cartItem = pageManager.cartPage.getCartItem(itemName);

    await pageManager.loginPage.loginAsUser(user);
    await item.addToCartByName();
    await pageManager.inventoryPage.openCart();

    const price = await cartItem.getItemPrice();
    expect(price).toContain("29.99");
    await pageManager.cartPage.clickCheckout();

    const shippingInfo = randomShippingInfo();
    await pageManager.checkoutPage.addFirstName(shippingInfo.firstName);
    await pageManager.checkoutPage.addLastName(shippingInfo.lastName);
    await pageManager.checkoutPage.addZip(shippingInfo.zip);

    await pageManager.checkoutPage.clickContinue();
    await pageManager.checkoutPage.isItemAdded(itemName);
    await pageManager.checkoutPage.clickFinish();
    await pageManager.checkoutPage.completeMessageContains(
      "Thank you for your order"
    );
  }
);

test.use({ userToLogin: USERS.visual_user });

test("SA-012 Sign in with state", { tag: "@purchase" }, async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
});
