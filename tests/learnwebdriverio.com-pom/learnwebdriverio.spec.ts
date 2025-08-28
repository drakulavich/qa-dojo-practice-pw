import { test, expect, Page } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { MainPage } from "./MainPage";
import { RegisterPage } from "./RegisterPage";

const randomUser = () => {
  return {
    email: faker.internet.email(),
    username: faker.internet
      .username()
      .replace(".", "")
      .replace("_", "")
      .replace("-", ""),
    password: faker.internet.password(),
  };
};

test(
  "QD-018 Sign up and open article from popular tag",
  { tag: "@tags" },
  async ({ page }) => {
    const user = randomUser();

    const mainPage = new MainPage(page);
    const registerPage = new RegisterPage(page);
    await mainPage.goToMain();
    await mainPage.clickRegisterLink();
    await registerPage.registerUser(user.username, user.email, user.password);
    await mainPage.clickYourFeedLink();

    await expect(
      mainPage.getArticleByName("No articles are here")
    ).toBeVisible();

    await mainPage.clickGlobalLink();
    await expect(mainPage.articlePreviews).toHaveCount(10);

    await mainPage.clickOnPopularTagByName("demo");

    await expect(mainPage.getArticleByName("demo")).toBeVisible();

    await mainPage.clickArticleByNumber(0);

    await expect(mainPage.getTagByName("demo")).toBeVisible();
  }
);
