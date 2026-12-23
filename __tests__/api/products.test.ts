import { createMocks } from 'node-mocks-http';
import handler from '@/pages/api/products';

describe('/api/products', () => {
  it('returns a list of products', async () => {
    const { req, res } = createMocks({
      method: 'GET',
    });
    await handler(req, res);
    expect(res._getStatusCode()).toBe(200);
    expect(JSON.parse(res._getData())).toEqual([
      { id: 1, name: 'Dark Chocolate', price: 10 },
      { id: 2, name: 'Milk Chocolate', price: 8 },
    ]);
  });
});
