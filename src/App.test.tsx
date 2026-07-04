import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche la page Lettrix', () => {
  render(<App />);
  expect(screen.getAllByText(/Lettrix/i).length).toBeGreaterThan(0);
});
