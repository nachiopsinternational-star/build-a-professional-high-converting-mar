import { render, screen } from '@testing-library/react';
import Admin from '@/pages/admin';

describe('Admin Page', () => {
  it('renders the admin page', () => {
    render(<Admin />);
    expect(screen.getByText(/Admin Dashboard/i)).toBeInTheDocument();
  });
});
