import { render, screen } from '../../test/render';
import { WeatherCharts } from './WeatherCharts';

describe('WeatherCharts', () => {
  it('renders temperature and precipitation charts', () => {
    render(
      <WeatherCharts
        hourly={Array.from({ length: 6 }, (_, index) => ({
          time: `2026-04-29T${String(index).padStart(2, '0')}:00`,
          temperature: 10 + index,
          feelsLike: 9 + index,
          precipitationChance: 20 + index,
          precipitationAmount: 0.5 + index * 0.2,
          conditionLabel: 'Nublado',
          conditionCode: 3
        }))}
        daily={Array.from({ length: 6 }, (_, index) => ({
          date: `2026-05-0${index + 1}`,
          high: 20 + index,
          low: 12 + index,
          precipitationChance: 35 + index,
          precipitationAmount: 2 + index,
          conditionLabel: 'Lluvia',
          conditionCode: 61
        }))}
      />
    );

    expect(screen.getByText(/temperatura proximas horas/i)).toBeInTheDocument();
    expect(screen.getByText(/precipitacion por dias/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/grafico de temperatura por horas/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/grafico de precipitacion por dias/i)).toBeInTheDocument();
  });
});
