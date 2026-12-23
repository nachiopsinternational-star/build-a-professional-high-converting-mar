import type { NextApiRequest, NextApiResponse } from "next";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ status: "error", message: "Method Not Allowed" });
  }

  const { items } = req.body as { items: CartItem[] };

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ status: "error", message: "Cart is empty" });
  }

  // In a real implementation, this would call the Stripe API to create a Checkout Session.
  // For now, we return a mock success response with a simulated session URL.
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return res.status(200).json({
    status: "success",
    sessionId: `mock_session_${Date.now()}`,
    url: `https://checkout.stripe.com/mock/${Date.now()}`,
    total,
  });
}
