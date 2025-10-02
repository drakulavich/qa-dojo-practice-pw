import { test as base, chromium, expect } from "@playwright/test";
import fs from "fs";
import { randomUser } from "../../../apps/learnwebdriverio.com/utils/randomData";
import { RegisterPage } from "../../../apps/learnwebdriverio.com/pages/RegisterPage";

export const test = base.extend({
  storageState: async ({ browser }, use) => {
    const storageStatePath = ".auth/storage-state.json";

    const isExist = fs.existsSync(storageStatePath);

    if (!isExist) {
      const page = await browser.newPage();
      const userData = randomUser();
      const registerPage = new RegisterPage(page);
      await page.goto("https://demo.learnwebdriverio.com/register");
      await registerPage.registerUser(userData);
      await expect(page.locator('[data-qa-id="site-nav"]')).toContainText(
        userData.username.toLowerCase()
      );

      await page.context().storageState({ path: storageStatePath as string });

      await page.close();
    }

    await use(storageStatePath);
  },
});
