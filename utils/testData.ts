import { randomUUID } from 'node:crypto';

export type Credentials = {
  email: string;
  password: string;
  securityAnswer: string;
};

/** Unique per call, so tests never share or collide on users. */
export function newCredentials(): Credentials {
  const id = randomUUID().slice(0, 8);
  return {
    email: `qa-${id}@example.test`,
    password: `Pw-${id}!`,
    securityAnswer: `answer-${id}`,
  };
}

export type Address = {
  country: string;
  fullName: string;
  mobileNum: number;
  zipCode: string;
  streetAddress: string;
  city: string;
  state: string;
};

export type Card = {
  fullName: string;
  cardNum: number;
  expMonth: number;
  expYear: number;
};

export const TEST_ADDRESS: Address = {
  country: 'Testland',
  fullName: 'QA Tester',
  mobileNum: 1234567890,
  zipCode: '1000',
  streetAddress: '1 Test Street',
  city: 'Testville',
  state: 'TS',
};

/** The public Visa test number. Never put a real card here. */
export const TEST_CARD: Card = {
  fullName: 'QA Tester',
  cardNum: 4111111111111111,
  expMonth: 12,
  expYear: 2099,
};
