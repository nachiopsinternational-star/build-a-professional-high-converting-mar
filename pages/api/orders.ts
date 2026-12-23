import type { NextApiRequest, NextApiResponse } from 'next';

const mockOrders = [
  {
    id: '1',
    customer: 'John Doe',
    date: '2023-10-01',
    total: 39.98,
    status: 'Delivered'
  },
  {
    id: '2',
    customer: 'Jane Smith',
    date: '2023-10-02',
    total: 24.99,
    status: 'Shipped'
  },
  {
    id: '3',
    customer: 'Bob Johnson',
    date: '2023-10-03',
    total: 19.99,
    status: 'Processing'
  }
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json(mockOrders);
}