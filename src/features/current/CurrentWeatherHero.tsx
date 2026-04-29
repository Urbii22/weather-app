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
      <h2 className="hero__city">{cityName}</h2>
      <div className="hero__temp">{formatTemperature(current.temperature)}</div>
      <p className="hero__condition">{current.conditionLabel}</p>
      <div className="hero__meta">
        <p>Sensacion {formatTemperature(current.feelsLike)}</p>
        <p>
          Max {formatTemperature(current.high)} / min {formatTemperature(current.low)}
        </p>
        <p>Lluvia {current.precipitationChance}%</p>
      </div>
    </section>
  );
}
