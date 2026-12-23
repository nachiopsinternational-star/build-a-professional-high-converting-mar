import React from 'react';

// Mock product data for the featured products showcase
const products = [
  {
    id: 1,
    name: "Midnight Truffle",
    price: 4.5,
    image: "/images/products/midnight-truffle.jpg",
  },
  {
    id: 2,
    name: "Salted Caramel Squares",
    price: 5.0,
    image: "/images/products/salted-caramel-squares.jpg",
  },
  {
    id: 3,
    name: "Hazelnut Praline Box",
    price: 12.0,
    image: "/images/products/hazelnut-praline-box.jpg",
  },
  {
    id: 4,
    name: "Seasonal Gift Set",
    price: 24.0,
    image: "/images/products/seasonal-gift-set.jpg",
  },
];

const FeaturedProducts: React.FC = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                <p className="text-xl font-bold text-amber-600">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
