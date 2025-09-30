import { test as base } from "@playwright/test";
import { PageManager } from "../../../apps/saucedemo.com/utils/PageManager";

export const test = base.extend<{ pageManager: PageManager }>({
  page: async ({ page }, use) => {
    await page.goto("https://www.saucedemo.com/");

    await use(page);
  },
  pageManager: async ({ page }, use) => {
    const pageManager = new PageManager(page);

    await use(pageManager);
  },
});
