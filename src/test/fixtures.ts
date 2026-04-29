import type { City, CurrentWeather } from '../domain/types';

export const cityFixture: City = {
  name: 'Burgos',
  latitude: 42.3439,
  longitude: -3.6969,
  country: 'Spain'
};

export const currentWeatherFixture: CurrentWeather = {
  temperature: 13,
  feelsLike: 12,
  conditionLabel: 'Parcialmente nublado',
  conditionCode: 2,
  high: 15,
  low: 8,
  precipitationChance: 10
};
