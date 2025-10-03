import { test as base } from "@playwright/test";
import { PageManager } from "../../../apps/saucedemo.com/utils/PageManager";
import { USERS } from "../../../apps/saucedemo.com/utils/users";

type MyFixture = {
  pageManager: PageManager;
  users: typeof USERS;
};

export const test = base.extend<MyFixture>({
  users: USERS,
  page: async ({ page }, use) => {
    await page.goto("https://www.saucedemo.com/");

    await use(page);
  },
  pageManager: async ({ page }, use) => {
    const pageManager = new PageManager(page);

    await use(pageManager);
  },
});
