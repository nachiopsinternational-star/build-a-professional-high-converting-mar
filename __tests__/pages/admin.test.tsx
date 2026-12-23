import { render, screen } from '@testing-library/react';
import Admin from '@/pages/admin';

describe('Admin', () => {
  it('renders a heading', () => {
    render(<Admin />);
    const heading = screen.getByRole('heading', {
      name: /admin dashboard/i,
    });
    expect(heading).toBeInTheDocument();
  });
});
