import { render, screen } from '@testing-library/react';
import HomePage from '@/pages/index';

describe('HomePage', () => {
  it('renders the HeroSection component', () => {
    render(<HomePage />);
    expect(screen.getByText(/Welcome to Our Chocolate World/i)).toBeInTheDocument();
  });
});
