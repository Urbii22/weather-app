import type { HourlyWeather } from '../../domain/types';
import { formatHourLabel, formatTemperature } from '../../lib/formatters';

export type HourlyForecastProps = {
  items: HourlyWeather[];
};

export function HourlyForecast({ items }: HourlyForecastProps) {
  const nextHours = items.slice(0, 6);

  return (
    <section className="hourly" aria-labelledby="hourly-title">
      <div className="section-heading">
        <h2 id="hourly-title">Proximas horas</h2>
      </div>
      <div className="hourly-grid">
        {nextHours.map((item) => (
          <article key={item.time} className={`hour-card hour-card--code-${item.conditionCode}`}>
            <p className="hour-card__time">{formatHourLabel(item.time)}</p>
            <strong className="hour-card__temperature">{formatTemperature(item.temperature)}</strong>
            <p className="hour-card__feels-like">Sensacion {formatTemperature(item.feelsLike)}</p>
            <p className="hour-card__precipitation">
              {item.precipitationChance}% lluvia · {item.precipitationAmount.toFixed(1)} mm
            </p>
            <p className="hour-card__condition">{item.conditionLabel}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
