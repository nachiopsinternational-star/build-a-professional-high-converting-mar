import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Head from "next/head";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export default function CheckoutPage() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cart = localStorage.getItem("cart");
    if (cart) {
      try {
        const parsed = JSON.parse(cart);
        setItems(parsed);
      } catch (e) {
        setError("Invalid cart data");
      }
    } else {
      setError("Your cart is empty");
    }
    setLoading(false);
  }, []);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    setProcessing(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (data.status === "success") {
        // In a real implementation, redirect to data.url
        alert(`Checkout successful! Order total: $${total.toFixed(2)}`);
        localStorage.removeItem("cart");
        router.push("/");
      } else {
        setError(data.message || "Checkout failed");
      }
    } catch (e) {
      setError("Network error. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Loading checkout...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Head>
        <title>Checkout | Artisanal Chocolate</title>
      </Head>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {items.length > 0 ? (
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>
            <ul className="divide-y divide-gray-200">
              {items.map((item) => (
                <li key={item.id} className="py-3 flex justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between">
              <span className="text-lg font-semibold text-gray-900">Total</span>
              <span className="text-lg font-bold text-gray-900">${total.toFixed(2)}</span>
            </div>
            <button
              onClick={handleCheckout}
              disabled={processing}
              className="mt-6 w-full bg-amber-700 hover:bg-amber-800 text-white font-semibold py-3 px-4 rounded-lg transition disabled:opacity-50"
            >
              {processing ? "Processing..." : "Proceed to Payment"}
            </button>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Your cart is empty.</p>
            <button
              onClick={() => router.push("/products")}
              className="mt-4 text-amber-700 hover:underline font-medium"
            >
              Browse Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
