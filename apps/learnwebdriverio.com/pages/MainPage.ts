import { expect, Locator, Page } from "@playwright/test";
import { BASE_URL } from "../utils/static";

export class MainPage {
  page: Page;
  registerLink: Locator;
  yourFeedLink: Locator;
  globalFeedLink: Locator;
  articlePreviews: Locator;
  popularTags: Locator;
  articleTags: Locator;

  constructor(page: Page) {
    this.page = page;
    this.registerLink = this.page.locator('a[href="/register"]');
    this.yourFeedLink = this.page.locator(
      "//a[normalize-space(text()) = 'Your Feed']"
    );
    this.globalFeedLink = this.page.locator(
      "//a[normalize-space(text()) = 'Global Feed']"
    );

    this.articlePreviews = this.page.locator(".article-preview");
    this.popularTags = this.page.locator(".sidebar .tag-pill");
    this.articleTags = this.page.locator(".article-page .tag-pill");
  }

  async goTo() {
    await this.page.goto(BASE_URL);
  }

  async clickRegisterLink() {
    await this.registerLink.click();
  }

  async clickGlobalLink() {
    await this.globalFeedLink.click();
    await expect(this.globalFeedLink).toContainClass("active");
  }

  async clickYourFeedLink() {
    await this.yourFeedLink.click();
    await expect(this.yourFeedLink).toContainClass("active");
  }

  getArticleByName(name: string): Locator {
    return this.articlePreviews.filter({ hasText: name });
  }

  async clickOnPreview(article: Locator) {
    await article.locator(".preview-link").click();
  }

  async clickOnPopularTagByName(tagName: string) {
    await this.popularTags.filter({ hasText: tagName }).click();
  }

  getTagByName(tagName: string): Locator {
    return this.articleTags.filter({ hasText: tagName });
  }

  async clickArticleByNumber(articleNumber = 0) {
    await this.articlePreviews
      .locator(".preview-link")
      .nth(articleNumber)
      .click();
  }
}
