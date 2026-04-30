import type { DailyWeather, HourlyWeather } from '../../domain/types';
import { formatDayLabel, formatHourLabel } from '../../lib/formatters';

type WeatherChartsProps = {
  hourly: HourlyWeather[];
  daily: DailyWeather[];
};

function buildLinePointsFromDomain(values: number[], width: number, height: number, min: number, max: number) {
  if (values.length === 0) {
    return '';
  }

  const range = max - min || 1;

  return values
    .map((value, index) => {
      const x = (index / Math.max(values.length - 1, 1)) * width;
      const y = height - ((value - min) / range) * height;
      return `${x},${y}`;
    })
    .join(' ');
}

export function WeatherCharts({ hourly, daily }: WeatherChartsProps) {
  const now = Date.now();
  const hourlySlice = hourly.filter((item) => new Date(item.time).getTime() >= now).slice(0, 5);
  const dailySlice = daily.slice(0, 6);
  const hourlyTemps = hourlySlice.map((item) => item.temperature);
  const hourlyFeelsLike = hourlySlice.map((item) => item.feelsLike);
  const tempMin = 0;
  const observedMax = Math.max(...hourlyTemps, ...hourlyFeelsLike, 0);
  const tempMax = Math.max(Math.ceil(observedMax + 2), 10);
  const dailyRain = dailySlice.map((item) => item.precipitationAmount);
  const maxRain = Math.max(...dailyRain, 1);
  const tempDelta = hourlyTemps.length > 1 ? hourlyTemps[hourlyTemps.length - 1] - hourlyTemps[0] : 0;
  const rainTotal = dailyRain.reduce((acc, value) => acc + value, 0);
  const trendLabel = tempDelta > 0.3 ? 'Sube' : tempDelta < -0.3 ? 'Baja' : 'Estable';

  return (
    <section className="charts" aria-labelledby="charts-title">
      <div className="section-heading">
        <h2 id="charts-title">Tendencias</h2>
      </div>
      <p className="charts-intro">Lectura rapida de evolucion termica y lluvia esperada.</p>

      <div className="charts-grid">
        <article className="chart-card">
          <div className="chart-card__head">
            <h3>Temperatura proximas 5h (°C)</h3>
            <span className="chart-badge">
              {trendLabel} {tempDelta >= 0 ? '+' : ''}
              {tempDelta.toFixed(1)}°
            </span>
          </div>
          <p className="chart-card__help">Linea azul: temperatura real. Naranja: sensacion termica.</p>
          <div className="chart-svg-wrap">
            <span className="chart-y-tick chart-y-tick--top">{tempMax.toFixed(0)}°C</span>
            <span className="chart-y-tick chart-y-tick--bottom">{tempMin.toFixed(0)}°C</span>
            <svg className="chart-svg" viewBox="0 0 300 140" role="img" aria-label="Grafico de temperatura por horas">
              <line x1="0" y1="20" x2="300" y2="20" stroke="#d8e3f0" strokeWidth="1" />
              <line x1="0" y1="70" x2="300" y2="70" stroke="#d8e3f0" strokeWidth="1" />
              <line x1="0" y1="120" x2="300" y2="120" stroke="#d8e3f0" strokeWidth="1" />
              <polyline
                points={buildLinePointsFromDomain(hourlyTemps, 300, 120, tempMin, tempMax)}
                fill="none"
                stroke="#006edc"
                strokeWidth="3"
              />
              <polyline
                points={buildLinePointsFromDomain(hourlyFeelsLike, 300, 120, tempMin, tempMax)}
                fill="none"
                stroke="#f08a24"
                strokeWidth="1.8"
                strokeDasharray="4 3"
              />
            </svg>
          </div>
          <div className="chart-legend">
            <span>
              <i className="chart-legend__line chart-legend__line--temp" />
              Temperatura
            </span>
            <span>
              <i className="chart-legend__line chart-legend__line--feels" />
              Sensacion termica
            </span>
          </div>
          <div className="chart-labels" style={{ gridTemplateColumns: `repeat(${hourlySlice.length}, minmax(0, 1fr))` }}>
            {hourlySlice.map((item) => (
              <span key={item.time}>{formatHourLabel(item.time)}</span>
            ))}
          </div>
        </article>

        <article className="chart-card">
          <div className="chart-card__head">
            <h3>Precipitacion por dias (mm)</h3>
            <span className="chart-badge">{rainTotal.toFixed(1)} mm total</span>
          </div>
          <p className="chart-card__help">Barras mas altas = mayor lluvia esperada ese dia.</p>
          <div className="rain-bars" role="img" aria-label="Grafico de precipitacion por dias en milimetros">
            {dailySlice.map((item) => (
              <div key={item.date} className="rain-bars__item">
                <div className="rain-bars__value">{item.precipitationAmount.toFixed(1)} mm</div>
                <div
                  className="rain-bars__bar"
                  style={{ height: `${Math.max((item.precipitationAmount / maxRain) * 92, 6)}px` }}
                />
                <div className="rain-bars__label">{formatDayLabel(item.date)}</div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
