import { render, screen } from '@testing-library/react';
import Index from '@/pages/index';

describe('Index Page', () => {
  it('renders the hero section', () => {
    render(<Index />);
    expect(screen.getByText(/Welcome to Our Chocolate World/i)).toBeInTheDocument();
  });
});
