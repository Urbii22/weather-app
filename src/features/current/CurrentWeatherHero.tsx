import type { CurrentWeather } from '../../domain/types';
import { formatTemperature } from '../../lib/formatters';

export type CurrentWeatherHeroProps = {
  cityName: string;
  current: CurrentWeather;
};

export function CurrentWeatherHero({ cityName, current }: CurrentWeatherHeroProps) {
  return (
    <section className={`hero hero--code-${current.conditionCode}`}>
      <div className="hero__glow" aria-hidden="true" />
      <p className="eyebrow">Tiempo ahora</p>
      <h1 className="hero__city">{cityName}</h1>
      <div className="hero__temp">{formatTemperature(current.temperature)}</div>
      <p className="hero__condition">{current.conditionLabel}</p>
      <div className="hero__meta">
        <p>Sensación {formatTemperature(current.feelsLike)}</p>
        <p>
          Máx {formatTemperature(current.high)} / mín {formatTemperature(current.low)}
        </p>
        <p>Lluvia {current.precipitationChance}%</p>
      </div>
    </section>
  );
}
