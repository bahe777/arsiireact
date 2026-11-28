import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ARSII GYM home page', () => {
  render(<App />);
  expect(screen.getByText(/Build your strongest/i)).toBeInTheDocument();
});
