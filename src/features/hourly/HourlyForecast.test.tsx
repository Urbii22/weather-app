import { render, screen } from '../../test/render';
import { HourlyForecast } from './HourlyForecast';

describe('HourlyForecast', () => {
  it('shows only the next 6 hours with key weather data', () => {
    render(
      <HourlyForecast
        items={Array.from({ length: 7 }, (_, index) => ({
          time: `2026-04-29T${String(index).padStart(2, '0')}:00`,
          temperature: 13,
          feelsLike: 11,
          precipitationChance: 45,
          precipitationAmount: 0.8,
          conditionLabel: 'Lluvia debil',
          conditionCode: 61
        }))}
      />
    );

    expect(screen.getByText('00:00')).toBeInTheDocument();
    expect(screen.getByText('05:00')).toBeInTheDocument();
    expect(screen.queryByText('06:00')).not.toBeInTheDocument();
    expect(screen.getAllByText(/sensacion 11/i).length).toBe(6);
    expect(screen.getAllByText(/45%/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/0.8 mm/i).length).toBe(6);
  });
});
