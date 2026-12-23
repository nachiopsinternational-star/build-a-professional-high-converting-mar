import Layout from '../components/Layout';

const OrderConfirmationPage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Order Confirmation</h1>
        <p className="text-gray-700 mb-4">Thank you for your order! Your order has been placed successfully.</p>
        <p className="text-gray-700 mb-4">You will receive an email confirmation shortly.</p>
      </div>
    </Layout>
  );
};

export default OrderConfirmationPage;