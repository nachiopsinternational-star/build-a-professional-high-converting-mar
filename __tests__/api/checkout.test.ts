import { createMocks } from 'node-mocks-http';
import handler from '@/pages/api/checkout';

describe('/api/checkout', () => {
  it('returns a success message', async () => {
    const { req, res } = createMocks({
      method: 'POST',
      body: { items: [{ id: 1, quantity: 2 }] },
    });
    await handler(req, res);
    expect(res._getStatusCode()).toBe(200);
    expect(JSON.parse(res._getData())).toEqual({
      message: 'Checkout successful',
    });
  });
});
