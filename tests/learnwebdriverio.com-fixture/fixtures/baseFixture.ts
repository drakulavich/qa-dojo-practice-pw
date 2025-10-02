import { test as base, expect } from "@playwright/test";
import fs from "fs";
import { User } from "../../../apps/learnwebdriverio.com/utils/randomData";
import { RegisterPage } from "../../../apps/learnwebdriverio.com/pages/RegisterPage";
import { BASE_URL } from "../../../apps/learnwebdriverio.com/utils/static";

const userData: User = {
  username: "qadojo2025",
  password: "IwantToPassTest!",
  email: "noreply@g.me.com",
};

export const test = base.extend({
  storageState: async ({ browser }, use) => {
    const storageStatePath = `.auth/${userData.username}-state.json`;

    const isExist = fs.existsSync(storageStatePath);
    if (!isExist) {
      const page = await browser.newPage();
      const registerPage = new RegisterPage(page);
      await page.goto(`${BASE_URL}/register`);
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
