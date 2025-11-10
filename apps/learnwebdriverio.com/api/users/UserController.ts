import { APIRequestContext, APIResponse } from "@playwright/test";
import { API_BASE_URL } from "../../utils/static";
import { UserRequest, UserResponse } from "./UserTypes";

export class UserController {
  request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async login(userData: UserRequest) {
    const response = await this.request.post(
      API_BASE_URL + "/api/users/login",
      {
        data: userData,
      }
    );

    return response;
  }

  async create(userData: UserRequest) {
    const response = await this.request.post(API_BASE_URL + "/api/users", {
      data: userData,
    });

    return response;
  }

  async getTokenFromResponse(response: APIResponse) {
    const responseJson: UserResponse = await response.json();

    return responseJson.user.token;
  }
}
