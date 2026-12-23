import { render, screen } from '@testing-library/react';
import OrderConfirmation from '@/pages/order-confirmation';

describe('Order Confirmation Page', () => {
  it('renders the order confirmation page', () => {
    render(<OrderConfirmation />);
    expect(screen.getByText(/Thank you for your order/i)).toBeInTheDocument();
  });
});
