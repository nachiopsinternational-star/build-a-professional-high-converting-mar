import { render, screen } from '@testing-library/react';
import ProductsPage from '@/pages/products';

describe('ProductsPage', () => {
  it('renders the FeaturedProducts component', () => {
    render(<ProductsPage />);
    expect(screen.getByText(/Our Featured Products/i)).toBeInTheDocument();
  });
});
