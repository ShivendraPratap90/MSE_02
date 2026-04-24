import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the shop header', () => {
  render(<App />);

  expect(screen.getByText(/shopeasy/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/search products/i)).toBeInTheDocument();
});
