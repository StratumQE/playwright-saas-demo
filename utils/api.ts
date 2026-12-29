import { expect, type APIRequestContext } from '@playwright/test';
import type { Address, Card, Credentials } from './testData';

export type SignedInUser = Credentials & {
  token: string;
  basketId: string;
};

type LoginResponse = { authentication: { token: string; bid: number } };
type CreatedResponse = { data: { id: number } };
type ProductSearchResponse = { data: { id: number; name: string }[] };

/** Headers that identify the user to the API. */
export function authHeaders(user: SignedInUser): Record<string, string> {
  return { Authorization: `Bearer ${user.token}` };
}

/**
 * Thin client for the Juice Shop REST API, used to set up test data fast
 * instead of clicking through the UI.
 */
export class JuiceShopApi {
  constructor(private readonly request: APIRequestContext) {}

  async registerUser(creds: Credentials): Promise<void> {
    const res = await this.request.post('/api/Users', {
      data: {
        email: creds.email,
        password: creds.password,
        passwordRepeat: creds.password,
        securityQuestion: { id: 1 },
        securityAnswer: creds.securityAnswer,
      },
    });
    await expect(res, `register ${creds.email}`).toBeOK();
  }

  async login(creds: Credentials): Promise<SignedInUser> {
    const res = await this.request.post('/rest/user/login', {
      data: { email: creds.email, password: creds.password },
    });
    await expect(res, `login ${creds.email}`).toBeOK();
    const { authentication } = (await res.json()) as LoginResponse;
    return { ...creds, token: authentication.token, basketId: String(authentication.bid) };
  }

  async productId(name: string): Promise<number> {
    const res = await this.request.get('/rest/products/search', { params: { q: name } });
    await expect(res).toBeOK();
    const { data } = (await res.json()) as ProductSearchResponse;
    const product = data.find((p) => p.name === name);
    if (!product) throw new Error(`Product not found: ${name}`);
    return product.id;
  }

  async addToBasket(user: SignedInUser, productName: string, quantity = 1): Promise<void> {
    const res = await this.request.post('/api/BasketItems', {
      headers: authHeaders(user),
      data: {
        ProductId: await this.productId(productName),
        BasketId: user.basketId,
        quantity,
      },
    });
    await expect(res, `add ${productName} to basket`).toBeOK();
  }

  /** Saves a delivery address and returns its id. */
  async addAddress(user: SignedInUser, address: Address): Promise<number> {
    const res = await this.request.post('/api/Addresss', {
      headers: authHeaders(user),
      data: address,
    });
    await expect(res, 'add address').toBeOK();
    return ((await res.json()) as CreatedResponse).data.id;
  }

  /** Saves a payment card and returns its id. */
  async addCard(user: SignedInUser, card: Card): Promise<number> {
    const res = await this.request.post('/api/Cards', { headers: authHeaders(user), data: card });
    await expect(res, 'add card').toBeOK();
    return ((await res.json()) as CreatedResponse).data.id;
  }
}
