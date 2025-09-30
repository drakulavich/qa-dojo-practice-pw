import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { InventoryPage } from "../pages/InventoryPage";
import { LoginPage } from "../pages/LoginPage";

export class PageManager {
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  inventoryPage: InventoryPage;
  loginPage: LoginPage;

  constructor(page: Page) {
    this.cartPage = new CartPage(page);
    this.checkoutPage = new CheckoutPage(page);
    this.inventoryPage = new InventoryPage(page);
    this.loginPage = new LoginPage(page);
  }
}
