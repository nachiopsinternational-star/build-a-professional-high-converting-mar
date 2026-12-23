import { render, screen } from '@testing-library/react';
import Checkout from '@/pages/checkout';

describe('Checkout Page', () => {
  it('renders the checkout page', () => {
    render(<Checkout />);
    expect(screen.getByText(/Checkout/i)).toBeInTheDocument();
  });
});
