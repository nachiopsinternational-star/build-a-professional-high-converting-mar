import { render, screen, fireEvent } from '@testing-library/react';
import Admin from '../../pages/admin';

describe('Admin Page', () => {
  it('renders admin dashboard', () => {
    render(<Admin />);
    expect(screen.getByText('Admin Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Products')).toBeInTheDocument();
    expect(screen.getByText('Orders')).toBeInTheDocument();
  });

  it('adds a new product', () => {
    render(<Admin />);
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'New Product' } });
    fireEvent.change(screen.getByLabelText('Price'), { target: { value: '10.99' } });
    fireEvent.click(screen.getByText('Add Product'));
    expect(screen.getByText('New Product')).toBeInTheDocument();
  });
});
