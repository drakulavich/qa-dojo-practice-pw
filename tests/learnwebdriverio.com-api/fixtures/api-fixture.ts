import { ArticleController } from "../../../apps/learnwebdriverio.com/api/articles/ArticleController";
import { UserController } from "../../../apps/learnwebdriverio.com/api/users/UserController";
import { test as base } from "@playwright/test";

type ApiControllers = {
  userController: UserController;
  articleController: ArticleController;
};

export const test = base.extend<ApiControllers>({
  userController: async ({ request }, use) => {
    const userController = new UserController(request);

    await use(userController);
  },
  articleController: async ({ request }, use) => {
    const articleController = new ArticleController(request);

    await use(articleController);
  },
});
