import { render, screen } from '../../test/render';
import { HourlyForecast } from './HourlyForecast';

describe('HourlyForecast', () => {
  it('shows hour, temperature, feels-like, precipitation, and condition', () => {
    render(
      <HourlyForecast
        items={[
          {
            time: '2026-04-29T15:00',
            temperature: 13,
            feelsLike: 11,
            precipitationChance: 45,
            conditionLabel: 'Lluvia débil',
            conditionCode: 61
          }
        ]}
      />
    );

    expect(screen.getByText('15:00')).toBeInTheDocument();
    expect(screen.getByText('13°')).toBeInTheDocument();
    expect(screen.getByText(/sensación 11°/i)).toBeInTheDocument();
    expect(screen.getByText(/45%/i)).toBeInTheDocument();
  });
});
