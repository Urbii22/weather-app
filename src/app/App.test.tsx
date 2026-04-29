import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders a weather app landmark and default loading copy', () => {
    render(<App />);

    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByText(/cargando tiempo/i)).toBeInTheDocument();
  });
});
