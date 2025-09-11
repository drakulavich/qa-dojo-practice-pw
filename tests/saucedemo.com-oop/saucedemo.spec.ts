// await page.goto('https://www.saucedemo.com/');
// await page.locator('[data-test="username"]').click();
// await page.locator('[data-test="username"]').fill('standard_user');
// await page.locator('[data-test="username"]').press('Tab');
// await page.locator('[data-test="password"]').click();
// await page.locator('[data-test="password"]').fill('secret_sauce');
// await page.locator('[data-test="login-button"]').click();
// await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
// await page.locator('[data-test="shopping-cart-link"]').click();
// await expect(page.locator('[data-test="inventory-item-name"]')).toContainText('Sauce Labs Backpack');
// await page.locator('[data-test="checkout"]').click();
// await page.locator('[data-test="firstName"]').click();
// await page.locator('[data-test="firstName"]').fill('Anton');
// await page.locator('[data-test="lastName"]').click();
// await page.locator('[data-test="lastName"]').fill('Yak');
// await page.locator('[data-test="postalCode"]').click();
// await page.locator('[data-test="postalCode"]').fill('3434545');
// await page.locator('[data-test="continue"]').click();
// await expect(page.locator('[data-test="inventory-item-name"]')).toContainText('Sauce Labs Backpack');
// await page.locator('[data-test="finish"]').click();
// await expect(page.locator('[data-test="complete-header"]')).toContainText('Thank you for your order!');

// Написати тест + page object
// 1.  Перейти https://www.saucedemo.com/
// 2. Залогінитись під існуючим юзером
// 3. Додати будь який товар в корзину
// 4. Перейти в корзину
// 5. Перевірити чи товар був доданий
// 6. Перейти на Checkout
// 7. Ввести рандомні данні FirstName, LastName, Zip  і натиснути. Continue
// 8. Перевірити чи це вс ще товар з кошика
// 9. Натиснути Finish
// 10. Перевірити повідомлення про успішну покупку

import { test, expect } from "@playwright/test";
import { BASE_URL, User } from "./utils/static";
import { LoginPage } from "./pages/LoginPage";
import { InventoryPage } from "./pages/InventoryPage";
import { CartPage } from "./pages/CartPage";
import { randomShippingInfo } from "./utils/randomData";
import { CheckoutPage } from "./pages/CheckoutPage";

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

    await page.goto(BASE_URL);

    await loginPage.loginAsUser(user);
    await inventoryPage.addItemByName(itemName);
    await inventoryPage.openCart();

    await cartPage.isItemAdded(itemName);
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
