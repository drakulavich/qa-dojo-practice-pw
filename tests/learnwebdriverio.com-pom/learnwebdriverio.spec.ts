import { test, expect } from "@playwright/test";
import { MainPage } from "./pages/MainPage";
import { RegisterPage } from "./pages/RegisterPage";
import { randomUser } from "./utils/randomData";
import { BASE_URL } from "./utils/static";

test(
  "QD-018 Sign up and open article from popular tag",
  { tag: "@tags" },
  async ({ page }) => {
    const mainPage = new MainPage(page);
    const registerPage = new RegisterPage(page);

    const user = randomUser();

    await mainPage.goTo();
    await mainPage.clickRegisterLink();
    await registerPage.registerUser(user);

    await mainPage.clickYourFeedLink();
    await expect(
      mainPage.getArticleByName("No articles are here")
    ).toBeVisible();

    await mainPage.clickGlobalLink();
    await mainPage.clickOnPopularTagByName("demo");
    await expect(page).toHaveURL(BASE_URL + "/tag/demo");

    await mainPage.clickArticleByNumber(0);
    await expect(mainPage.getTagByName("demo")).toBeVisible();
  }
);
