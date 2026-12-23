import { createMocks } from 'node-mocks-http';
import checkoutHandler from '@/pages/api/checkout';

describe('Checkout API', () => {
  it('processes a checkout', async () => {
    const { req, res } = createMocks({
      method: 'POST',
      body: {
        items: [
          { id: 1, quantity: 2 }
        ]
      }
    });
    await checkoutHandler(req, res);
    expect(res._getStatusCode()).toBe(200);
    expect(JSON.parse(res._getData())).toEqual({
      success: true,
      orderId: expect.any(String)
    });
  });
});
