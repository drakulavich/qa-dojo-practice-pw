import { expect, test } from "@playwright/test";
import { LoginPage } from "../../apps/saucedemo.com/pages/LoginPage";
import { InventoryPage } from "../../apps/saucedemo.com/pages/InventoryPage";
import { CartPage } from "../../apps/saucedemo.com/pages/CartPage";
import { randomShippingInfo } from "../../apps/saucedemo.com/utils/randomData";
import { CheckoutPage } from "../../apps/saucedemo.com/pages/CheckoutPage";
import { User } from "../../apps/saucedemo.com/types/userType";

test(
  "SA-011 Sign in and add item to the cart",
  { tag: "@purchase" },
  async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    const user: User = {
      username: "standard_user",
      password: "secret_sauce",
    };
    const itemName = "Sauce Labs Backpack";
    const item = inventoryPage.getProductItem(itemName);
    const cartItem = cartPage.getCartItem(itemName);

    await page.goto("/");

    await loginPage.loginAsUser(user);
    await item.addToCartByName();
    await inventoryPage.openCart();

    const price = await cartItem.getItemPrice();
    expect(price).toContain("29.99");
    await cartPage.clickCheckout();

    const shippingInfo = randomShippingInfo();
    await checkoutPage.addFirstName(shippingInfo.firstName);
    await checkoutPage.addLastName(shippingInfo.lastName);
    await checkoutPage.addZip(shippingInfo.zip);

    await checkoutPage.clickContinue();
    await checkoutPage.isItemAdded(itemName);
    await checkoutPage.clickFinish();
    await checkoutPage.completeMessageContains("Thank you for your order");
  }
);
