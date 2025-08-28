import { expect, Page } from "@playwright/test";

export function ArticlePage(page: Page) {
  this.articleTitle = page.locator('[data-qa-id="article-title"]');
  this.articleBody = page.locator('[data-qa-id="article-body"]');
  this.deleteButton = page.locator('[data-qa-id="article-delete"]');
  this.commentButton = page.locator("form button");

  this.checkArticlePublished = async function (article) {
    await expect(this.articleTitle).toContainText(article.title);
    await expect(this.articleBody).toContainText(article.content);
    await expect(this.deleteButton.first()).toBeVisible();
    await expect(this.commentButton).toBeVisible();
  };
}
