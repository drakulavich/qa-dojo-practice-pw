import { test, expect } from "@playwright/test";
import { MainPage } from "./MainPage";
import { LoginPage } from "./LoginPage";
import { EditorPage } from "./EditorPage";
import { ArticlePage } from "./ArticlePage";

const USER = {
  email: "dra@kula.vich",
  name: "drakulavich",
  password: "12345",
};

test(
  "QD-011 login with correct user creds",
  { tag: "@auth" },
  async ({ page }) => {
    await page.goto("https://demo.learnwebdriverio.com/");

    const mainPage = new MainPage(page);
    const loginPage = new LoginPage(page);

    await mainPage.openLoginPage();
    await loginPage.loginWithUser(USER.email, USER.password);

    await mainPage.checkUsernameVisible(USER.name);
  }
);

test(
  "QD-012 login with incorrect creds",
  { tag: "@auth" },
  async ({ page }) => {
    await page.goto("https://demo.learnwebdriverio.com/");

    const mainPage = new MainPage(page);
    const loginPage = new LoginPage(page);

    await mainPage.openLoginPage();
    await loginPage.loginWithUser(USER.email, USER.password + "wrong");

    await loginPage.errorContains("email or password is invalid");
  }
);

test.describe("Logged user", async () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://demo.learnwebdriverio.com/");

    const mainPage = new MainPage(page);
    const loginPage = new LoginPage(page);

    await mainPage.openLoginPage();
    await loginPage.loginWithUser(USER.email, USER.password);
  });

  test("QD-013 create new article", { tag: "@article" }, async ({ page }) => {
    const article = {
      title: "Test Article ayak 5",
      about: "about future",
      content: "My text here",
      tags: "pw, testing",
    };

    const editorPage = new EditorPage(page);
    const articlePage = new ArticlePage(page);
    const mainPage = new MainPage(page);

    await mainPage.openEditor();
    await editorPage.publishArticle(article);
    await articlePage.checkArticlePublished(article);
  });

  test("QD-014 show my articles", { tag: "@article" }, async ({ page }) => {
    await page.locator(`a[href="/@${USER.name}/"].nav-link`).click();
    await expect(
      page
        .locator('[data-qa-type="preview-title"]')
        .filter({ hasText: "Test Article ayak 4" })
    ).toBeVisible();

    await page.locator(`a[href="/@${USER.name}/favorites"].nav-link`).click();
    await expect(
      page
        .locator('[data-qa-type="preview-title"]')
        .filter({ hasText: "NEW TITLE UPDATE" })
    ).toBeVisible();
  });

  test("QD-015 can log out", { tag: "@auth" }, async ({ page }) => {
    await page.locator('a[href="/settings"]').click();

    await page.locator(".btn-outline-danger").click();

    await expect(page).toHaveURL("https://demo.learnwebdriverio.com/");
    await expect(page.locator('a[href="/login"]')).toBeVisible();
  });
});
