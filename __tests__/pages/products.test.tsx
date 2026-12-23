import { render, screen } from '@testing-library/react';
import Products from '@/pages/products';

describe('Products', () => {
  it('renders a heading', () => {
    render(<Products />);
    const heading = screen.getByRole('heading', {
      name: /our products/i,
    });
    expect(heading).toBeInTheDocument();
  });
});
