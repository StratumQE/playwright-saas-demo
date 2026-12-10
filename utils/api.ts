import { expect, type APIRequestContext } from '@playwright/test';
import type { Credentials } from './testData';

export type SignedInUser = Credentials & {
  token: string;
  basketId: string;
};

type LoginResponse = { authentication: { token: string; bid: number } };
type ProductSearchResponse = { data: { id: number; name: string }[] };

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
      headers: { Authorization: `Bearer ${user.token}` },
      data: {
        ProductId: await this.productId(productName),
        BasketId: user.basketId,
        quantity,
      },
    });
    await expect(res, `add ${productName} to basket`).toBeOK();
  }
}
