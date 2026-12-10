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
