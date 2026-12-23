import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

interface Order {
  id: string;
  products: Product[];
  total: number;
  date: string;
}

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({});
  const router = useRouter();

  useEffect(() => {
    // Fetch products and orders from mock API
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));

    // In a real app, you would fetch orders from an API
    // This is just a mock for demonstration
    setOrders([
      {
        id: '1',
        products: [
          { id: '1', name: 'Dark Chocolate Bar', price: 5.99, description: 'Rich dark chocolate', image: '/images/dark-chocolate.jpg' }
        ],
        total: 5.99,
        date: '2023-05-01'
      }
    ]);
  }, []);

  const handleAddProduct = () => {
    // In a real app, you would send this to an API
    const id = Date.now().toString();
    setProducts([...products, { ...newProduct, id } as Product]);
    setNewProduct({});
  };

  const handleDeleteProduct = (id: string) => {
    // In a real app, you would send this to an API
    setProducts(products.filter(product => product.id !== id));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Manage Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Product Name"
            value={newProduct.name || ''}
            onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
            className="p-2 border rounded"
          />
          <input
            type="number"
            placeholder="Price"
            value={newProduct.price || ''}
            onChange={(e) => setNewProduct({...newProduct, price: parseFloat(e.target.value)})}
            className="p-2 border rounded"
          />
          <input
            type="text"
            placeholder="Description"
            value={newProduct.description || ''}
            onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
            className="p-2 border rounded"
          />
          <input
            type="text"
            placeholder="Image URL"
            value={newProduct.image || ''}
            onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
            className="p-2 border rounded"
          />
        </div>
        <button
          onClick={handleAddProduct}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Product
        </button>

        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4">Product List</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map(product => (
              <div key={product.id} className="border p-4 rounded">
                <h4 className="font-bold">{product.name}</h4>
                <p>${product.price.toFixed(2)}</p>
                <p>{product.description}</p>
                <button
                  onClick={() => handleDeleteProduct(product.id)}
                  className="mt-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">View Orders</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead>
              <tr>
                <th className="py-2 px-4 border-b">Order ID</th>
                <th className="py-2 px-4 border-b">Products</th>
                <th className="py-2 px-4 border-b">Total</th>
                <th className="py-2 px-4 border-b">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td className="py-2 px-4 border-b">{order.id}</td>
                  <td className="py-2 px-4 border-b">
                    {order.products.map(product => (
                      <div key={product.id}>{product.name}</div>
                    ))}
                  </td>
                  <td className="py-2 px-4 border-b">${order.total.toFixed(2)}</td>
                  <td className="py-2 px-4 border-b">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}