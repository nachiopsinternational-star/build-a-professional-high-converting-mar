import { render, screen } from '@testing-library/react';
import Products from '@/pages/products';

describe('Products Page', () => {
  it('renders the products page', () => {
    render(<Products />);
    expect(screen.getByText(/Our Chocolate Collection/i)).toBeInTheDocument();
  });
});
