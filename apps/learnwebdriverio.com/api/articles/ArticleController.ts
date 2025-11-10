import { APIRequestContext } from "@playwright/test";
import { Article, ArticleCreation } from "./articleTypes";
import { API_BASE_URL } from "../../utils/static";

export class ArticleController {
  request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async createArticle(articleData: Article, token: string) {
    const requestBody: ArticleCreation = {
      article: articleData,
    };

    const response = this.request.post(API_BASE_URL + "/api/articles", {
      data: requestBody,
      headers: {
        authorization: `Token ${token}`,
      },
    });

    return response;
  }
}
