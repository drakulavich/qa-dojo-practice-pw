import { faker } from "@faker-js/faker";

export type User = {
  username: string;
  email: string;
  password: string;
};

export const randomUser = (): User => {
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
