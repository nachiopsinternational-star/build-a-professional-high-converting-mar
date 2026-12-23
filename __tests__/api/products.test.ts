import { getProducts } from '../../pages/api/products';

describe('Products API', () => {
  it('returns an array of products', async () => {
    const products = await getProducts();
    expect(Array.isArray(products)).toBe(true);
  });
});