import { render, screen } from '../../test/render';
import { HourlyForecast } from './HourlyForecast';

describe('HourlyForecast', () => {
  it('shows only the next 6 hours with key weather data', () => {
    const now = new Date();
    const past = new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString();

    render(
      <HourlyForecast
        items={[
          {
            time: past,
            temperature: 7,
            feelsLike: 6,
            precipitationChance: 20,
            precipitationAmount: 0.3,
            conditionLabel: 'Nublado',
            conditionCode: 3
          },
          ...Array.from({ length: 7 }, (_, index) => ({
            time: new Date(now.getTime() + index * 60 * 60 * 1000).toISOString(),
            temperature: 13,
            feelsLike: 11,
            precipitationChance: 45,
            precipitationAmount: 0.8,
            conditionLabel: 'Lluvia debil',
            conditionCode: 61
          }))
        ]}
      />
    );

    const firstExpected = new Intl.DateTimeFormat('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(now);

    expect(screen.getByText(firstExpected)).toBeInTheDocument();
    expect(screen.queryByText('Nublado')).not.toBeInTheDocument();
    expect(screen.getAllByText('11°').length).toBe(6);
    expect(screen.getAllByText(/45%/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/0.8 mm/i).length).toBe(6);
  });
});
