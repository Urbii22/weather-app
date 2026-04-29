import { render, screen } from '../../test/render';
import { CurrentWeatherHero } from './CurrentWeatherHero';

describe('CurrentWeatherHero', () => {
  it('shows city, current temperature, feels-like, and day summary', () => {
    render(
      <CurrentWeatherHero
        cityName="Burgos"
        current={{
          temperature: 14,
          feelsLike: 11,
          conditionLabel: 'Nublado',
          conditionCode: 3,
          high: 17,
          low: 8,
          precipitationChance: 35
        }}
      />
    );

    expect(screen.getByText('Burgos')).toBeInTheDocument();
    expect(screen.getByText('14°')).toBeInTheDocument();
    expect(screen.getByText(/sensación 11°/i)).toBeInTheDocument();
    expect(screen.getByText(/máx 17°/i)).toBeInTheDocument();
  });
});
