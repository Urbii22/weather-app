import type { HourlyWeather } from '../../domain/types';
import { formatHourLabel, formatTemperature } from '../../lib/formatters';
import { getWeatherIcon } from '../../lib/weatherIcons';

export type HourlyForecastProps = {
  items: HourlyWeather[];
};

export function HourlyForecast({ items }: HourlyForecastProps) {
  const now = new Date();
  const currentHourStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours()).getTime();
  const nextHours = items.filter((item) => new Date(item.time).getTime() >= currentHourStart).slice(0, 6);

  return (
    <section className="hourly" aria-labelledby="hourly-title">
      <div className="section-heading">
        <h2 id="hourly-title">Proximas horas</h2>
      </div>
      <div className="hourly-head" aria-hidden="true">
        <span>Hora</span>
        <span>Temp</span>
        <span>Sensacion</span>
        <span>Lluvia</span>
        <span>Estado</span>
      </div>
      <div className="hourly-list">
        {nextHours.map((item) => {
          const weatherIcon = getWeatherIcon(item.conditionCode);

          return (
            <article key={item.time} className={`hour-row hour-row--code-${item.conditionCode}`}>
              <p className="hour-row__time">{formatHourLabel(item.time)}</p>
              <strong className="hour-row__temp">{formatTemperature(item.temperature)}</strong>
              <p className="hour-row__feels">{formatTemperature(item.feelsLike)}</p>
              <p className="hour-row__rain">{item.precipitationChance}% · {item.precipitationAmount.toFixed(1)} mm</p>
              <p className="hour-row__condition">
                <span className="weather-icon" aria-hidden="true">
                  {weatherIcon}
                </span>{' '}
                {item.conditionLabel}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
