import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
  ingredients?: string[];
  origin?: string;
  dietaryTags?: string[];
  tags?: string[];
}

export default function ProductDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Failed to fetch products');
        const data: Product[] = await res.json();
        const found = data.find((p) => p.id === id);
        if (!found) {
          setError('Product not found');
          return;
        }
        setProduct(found);
      } catch (err) {
        setError('An error occurred while loading the product.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-pulse text-gray-500 text-lg">Loading product…</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <p className="text-red-600 text-lg">{error || 'Product not found'}</p>
        <Link href="/products" className="text-cocoa-700 hover:underline font-medium">
          ← Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/products" className="inline-flex items-center text-cocoa-600 hover:text-cocoa-800 mb-8 font-medium">
        ← Back to Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image */}
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-auto rounded-2xl shadow-lg object-cover aspect-square"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-cocoa-900 mb-2">{product.name}</h1>
            <p className="text-2xl font-semibold text-cocoa-700">
              ${product.price.toFixed(2)}
            </p>
          </div>

          {product.description && (
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          )}

          {/* Dietary Tags */}
          {product.dietaryTags && product.dietaryTags.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-cocoa-800 uppercase tracking-wide mb-2">
                Dietary
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.dietaryTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-cocoa-100 text-cocoa-800 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Origin */}
          {product.origin && (
            <div>
              <h3 className="text-sm font-semibold text-cocoa-800 uppercase tracking-wide mb-1">
                Origin
              </h3>
              <p className="text-gray-700">{product.origin}</p>
            </div>
          )}

          {/* Ingredients */}
          {product.ingredients && product.ingredients.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-cocoa-800 uppercase tracking-wide mb-1">
                Ingredients
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {product.ingredients.map((ing) => (
                  <li key={ing}>{ing}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-cocoa-800 uppercase tracking-wide mb-2">
                Categories
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="pt-4">
            <button
              className="w-full sm:w-auto px-8 py-4 bg-cocoa-800 text-white font-semibold rounded-xl hover:bg-cocoa-900 transition-colors shadow-md"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}