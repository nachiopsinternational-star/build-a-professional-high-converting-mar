import type { NextApiRequest, NextApiResponse } from 'next';

const mockProducts = [
  {
    id: '1',
    name: 'Dark Chocolate Truffles',
    description: 'Premium dark chocolate truffles made with the finest cocoa beans.',
    price: 19.99,
    image: '/images/dark-chocolate-truffles.jpg',
    category: 'dark chocolate'
  },
  {
    id: '2',
    name: 'Milk Chocolate Bars',
    description: 'Classic milk chocolate bars with a smooth, creamy texture.',
    price: 14.99,
    image: '/images/milk-chocolate-bars.jpg',
    category: 'milk chocolate'
  },
  {
    id: '3',
    name: 'Vegan Chocolate Box',
    description: 'A delightful selection of vegan-friendly chocolate treats.',
    price: 24.99,
    image: '/images/vegan-chocolate-box.jpg',
    category: 'vegan'
  }
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json(mockProducts);
}