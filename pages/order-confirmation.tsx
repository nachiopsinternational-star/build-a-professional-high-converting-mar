import Layout from '../components/Layout';
import { useRouter } from 'next/router';

const OrderConfirmationPage = () => {
  const router = useRouter();
  const { orderId } = router.query;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Order Confirmation</h1>
        <p className="text-gray-700 mb-4">Thank you for your order! Your order ID is {orderId}.</p>
        <p className="text-gray-700 mb-4">You will receive an email confirmation shortly.</p>
        <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => router.push('/')}>Continue Shopping</button>
      </div>
    </Layout>
  );
};

export default OrderConfirmationPage;