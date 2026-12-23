import { createMocks } from 'node-mocks-http';
import handler from '../../pages/api/checkout';

describe('/api/checkout', () => {
  it('handles POST request', async () => {
    const { req, res } = createMocks({
      method: 'POST',
      body: {
        name: 'John Doe',
        email: 'john@example.com',
        address: '123 Main St'
      }
    });

    await handler(req, res);
    expect(res._getStatusCode()).toBe(200);
    expect(JSON.parse(res._getData())).toEqual({
      success: true,
      orderId: expect.any(String)
    });
  });
});
