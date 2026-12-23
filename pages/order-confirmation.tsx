import { useRouter } from 'next/router';

const OrderConfirmationPage = () => {
  const router = useRouter();
  const { orderId } = router.query;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Order Confirmation</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="mb-4">Thank you for your purchase!</p>
        <p className="mb-4">Your order ID is: <strong>{orderId}</strong></p>
        <p>We've sent a confirmation email to your address.</p>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;