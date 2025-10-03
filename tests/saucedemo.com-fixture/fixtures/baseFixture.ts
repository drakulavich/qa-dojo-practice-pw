import { test as base, expect } from "@playwright/test";
import fs from "fs";
import { PageManager } from "../../../apps/saucedemo.com/utils/PageManager";
import { USERS } from "../../../apps/saucedemo.com/utils/users";
import { LoginPage } from "../../../apps/saucedemo.com/pages/LoginPage";

type MyFixture = {
  userToLogin: string | undefined;
  pageManager: PageManager;
  users: typeof USERS;
};

export const test = base.extend<MyFixture>({
  userToLogin: undefined,
  users: USERS,
  page: async ({ page }, use) => {
    await page.goto("https://www.saucedemo.com/");

    await use(page);
  },
  pageManager: async ({ page }, use) => {
    const pageManager = new PageManager(page);

    await use(pageManager);
  },
  storageState: async ({ browser, userToLogin }, use) => {
    const storageStatePath = `.auth/${userToLogin}-state.json`;

    if (userToLogin === undefined) {
      use(undefined);
    } else {
      const isExist = fs.existsSync(storageStatePath);
      if (!isExist) {
        const page = await browser.newPage();
        const loginPage = new LoginPage(page);
        await page.goto("https://www.saucedemo.com");
        loginPage.loginWithUsername(userToLogin!);
        await expect(
          page.locator('[data-test="shopping-cart-link"]')
        ).toBeVisible();

        await page.context().storageState({ path: storageStatePath as string });
        await page.close();
      }

      await use(storageStatePath);
    }
  },
});
