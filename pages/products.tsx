import { useEffect, useState } from 'react';
import FeaturedProducts from '../components/FeaturedProducts';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  tags: string[];
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data: Product[]) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Our Products</h1>
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <FeaturedProducts products={products} />
      )}
    </main>
  );
}
