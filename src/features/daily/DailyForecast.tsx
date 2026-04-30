import type { DailyWeather } from '../../domain/types';
import { formatDayLabel, formatTemperature } from '../../lib/formatters';
import { getWeatherIcon } from '../../lib/weatherIcons';

type DailyForecastProps = {
  items: DailyWeather[];
};

export function DailyForecast({ items }: DailyForecastProps) {
  return (
    <section className="daily" aria-labelledby="daily-title">
      <div className="section-heading">
        <h2 id="daily-title">Proximos dias</h2>
      </div>
      <div className="daily-list">
        {items.map((item) => {
          const weatherIcon = getWeatherIcon(item.conditionCode);

          return (
            <article key={item.date} className={`day-row day-row--code-${item.conditionCode}`}>
              <p className="day-row__date">{formatDayLabel(item.date)}</p>
              <p className="day-row__condition">
                <span className="weather-icon" aria-hidden="true">
                  {weatherIcon}
                </span>{' '}
                {item.conditionLabel}
              </p>
              <p className="day-row__rain">
                {item.precipitationChance}% · {item.precipitationAmount.toFixed(1)} mm
              </p>
              <p className="day-row__temp">
                <strong>{formatTemperature(item.high)}</strong>
                <span>{formatTemperature(item.low)}</span>
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
