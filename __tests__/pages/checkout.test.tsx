import { render, screen, fireEvent } from '@testing-library/react';
import Checkout from '../../pages/checkout';

describe('Checkout Page', () => {
  it('renders checkout form', () => {
    render(<Checkout />);
    expect(screen.getByText('Checkout')).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Address')).toBeInTheDocument();
    expect(screen.getByText('Place Order')).toBeInTheDocument();
  });

  it('submits checkout form', () => {
    render(<Checkout />);
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText('Address'), { target: { value: '123 Main St' } });
    fireEvent.click(screen.getByText('Place Order'));
    expect(screen.getByText('Order Confirmation')).toBeInTheDocument();
  });
});
