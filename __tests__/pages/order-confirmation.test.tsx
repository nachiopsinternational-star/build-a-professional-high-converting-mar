import { render, screen } from '@testing-library/react';
import OrderConfirmation from '../../pages/order-confirmation';

describe('Order Confirmation Page', () => {
  it('renders order confirmation details', () => {
    render(<OrderConfirmation />);
    expect(screen.getByText('Order Confirmation')).toBeInTheDocument();
    expect(screen.getByText('Thank you for your order!')).toBeInTheDocument();
    expect(screen.getByText('Order Details')).toBeInTheDocument();
  });
});
