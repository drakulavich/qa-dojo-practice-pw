import { expect } from "@playwright/test";
import { test } from "./fixtures/api-fixture";
import {
  UserRegistration,
  UserResponse,
} from "../../apps/learnwebdriverio.com/api/users/UserTypes";
import { Article } from "../../apps/learnwebdriverio.com/api/articles/articleTypes";

test("create user - should be created", async ({ userController }) => {
  const createUser: UserRegistration = {
    username: "drakulavich",
    email: "dra@kula.vich.by",
    password: "new-admin-pass",
  };

  const response = await userController.create({ user: createUser });

  const responseJson: UserResponse = await response.json();
  expect(responseJson.user.token).toBeTruthy();
});

test("login user - should be succesful", async ({ userController }) => {
  const loginUser: UserRegistration = {
    email: "dra@kula.vich.by",
    password: "new-admin-pass",
  };

  const response = await userController.login({ user: loginUser });

  const responseJson: UserResponse = await response.json();
  expect(responseJson.user.token).toBeTruthy();
});

test("create article - should be succesful", async ({
  userController,
  articleController,
}) => {
  const loginUser: UserRegistration = {
    email: "dra@kula.vich.by",
    password: "new-admin-pass",
  };

  const response = await userController.login({ user: loginUser });
  const token = await userController.getTokenFromResponse(response);

  const requestBody: Article = {
    title: "Once upon a time",
    description: "test",
    body: "Zhyl byl pes",
    tagList: [],
  };

  const articleResponse = await articleController.createArticle(
    requestBody,
    token!
  );
  expect(articleResponse).toBeOK();
});
