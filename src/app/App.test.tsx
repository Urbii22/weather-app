import { render, screen } from '../test/render';
import App from './App';
import { getLastCity, saveLastCity } from '../lib/storage';
import { formatTemperature, formatHourLabel } from '../lib/formatters';

describe('App', () => {
  it('renders a weather app landmark and default loading copy', () => {
    render(<App />);

    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByText(/cargando tiempo/i)).toBeInTheDocument();
  });
});

describe('storage helpers', () => {
  it('returns null when no city was saved', () => {
    expect(getLastCity()).toBeNull();
  });

  it('round-trips the last city', () => {
    saveLastCity({
      name: 'Burgos',
      latitude: 42.3439,
      longitude: -3.6969,
      country: 'Spain'
    });

    expect(getLastCity()?.name).toBe('Burgos');
  });
});

describe('formatters', () => {
  it('formats rounded celsius temperatures', () => {
    expect(formatTemperature(12.6)).toBe('13°');
  });

  it('formats hourly labels in 24-hour time', () => {
    expect(formatHourLabel('2026-04-29T15:00')).toBe('15:00');
  });
});
