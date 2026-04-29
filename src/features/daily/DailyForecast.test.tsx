import { render, screen } from '../../test/render';
import { DailyForecast } from './DailyForecast';

describe('DailyForecast', () => {
  it('shows condition, rain chance, and high/low per day', () => {
    render(
      <DailyForecast
        items={[
          {
            date: '2026-04-29',
            high: 19,
            low: 11,
            precipitationChance: 40,
            precipitationAmount: 4.6,
            conditionLabel: 'Intervalos nubosos',
            conditionCode: 2
          }
        ]}
      />
    );

    expect(screen.getByText(/intervalos nubosos/i)).toBeInTheDocument();
    expect(screen.getByText(/40%/i)).toBeInTheDocument();
    expect(screen.getByText(/4.6 mm/i)).toBeInTheDocument();
    expect(screen.getByText(/19/)).toBeInTheDocument();
    expect(screen.getByText(/11/)).toBeInTheDocument();
  });
});
