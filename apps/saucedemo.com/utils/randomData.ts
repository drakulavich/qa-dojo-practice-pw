import { faker } from "@faker-js/faker";

export type ShippingInfo = {
  firstName: string;
  lastName: string;
  zip: string;
};

export const randomShippingInfo = (): ShippingInfo => {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    zip: faker.location.zipCode(),
  };
};
