import type { NextApiRequest, NextApiResponse } from 'next';

const products = [
  {
    id: 1,
    name: 'Midnight Dark Chocolate',
    price: 8.5,
    image: '/images/products/midnight-dark.jpg',
    tags: ['dark', 'bestseller'],
  },
  {
    id: 2,
    name: 'Velvet Milk Chocolate',
    price: 7.0,
    image: '/images/products/velvet-milk.jpg',
    tags: ['milk', 'bestseller'],
  },
  {
    id: 3,
    name: 'Vegan Dark Chocolate',
    price: 7.5,
    image: '/images/products/vegan-dark.jpg',
    tags: ['vegan', 'dark'],
  },
  {
    id: 4,
    name: 'Truffle Assortment',
    price: 24.0,
    image: '/images/products/truffle-assortment.jpg',
    tags: ['truffle', 'gift'],
  },
  {
    id: 5,
    name: 'Seasonal Gift Box',
    price: 45.0,
    image: '/images/products/seasonal-gift-box.jpg',
    tags: ['gift', 'seasonal'],
  },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json(products);
}
