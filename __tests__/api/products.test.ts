import { createMocks } from 'node-mocks-http';
import productsHandler from '@/pages/api/products';

describe('/api/products', () => {
  it('returns a list of products', async () => {
    const { req, res } = createMocks({
      method: 'GET'
    });

    await productsHandler(req, res);
    expect(res._getStatusCode()).toBe(200);
    expect(JSON.parse(res._getData())).toEqual(expect.arrayContaining([
      expect.objectContaining({
        id: expect.any(Number),
        name: expect.any(String),
        price: expect.any(Number)
      })
    ]));
  });
});
