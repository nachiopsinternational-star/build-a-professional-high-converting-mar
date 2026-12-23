import { render, screen } from '@testing-library/react';
import OrderConfirmation from '@/pages/order-confirmation';

describe('OrderConfirmation', () => {
  it('renders a heading', () => {
    render(<OrderConfirmation />);
    const heading = screen.getByRole('heading', {
      name: /order confirmation/i,
    });
    expect(heading).toBeInTheDocument();
  });
});
