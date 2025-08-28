import { Page } from "@playwright/test";

export function EditorPage(page: Page) {
  this.titleInput = page.locator('[data-qa-id="editor-title"]');
  this.descriptionInput = page.locator('[data-qa-id="editor-description"]');
  this.contentTextBox = page.locator('[data-qa-id="editor-body"] textarea');
  this.tagsInput = page.locator('[data-qa-id="editor-tags"]');
  this.publishButton = page.locator('[data-qa-id="editor-publish"]');

  this.publishArticle = async function (article) {
    await this.titleInput.fill(article.title);
    await this.descriptionInput.fill(article.about);
    await this.contentTextBox.fill(article.content);
    await this.tagsInput.fill(article.tags);
    await this.publishButton.click();
  };
}
