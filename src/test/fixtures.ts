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

export const geocodingApiResponseFixture = {
  results: [
    {
      id: 3127461,
      name: 'Burgos',
      latitude: 42.3439,
      longitude: -3.6969,
      country: 'Spain'
    },
    {
      id: 6296341,
      name: 'Burgos Airport',
      latitude: 42.3576,
      longitude: -3.6208,
      country: 'Spain'
    }
  ]
};

export const forecastApiResponseFixture = {
  current: {
    temperature_2m: 13.2,
    apparent_temperature: 12.4,
    weather_code: 3,
    wind_speed_10m: 18.6,
    precipitation_probability: 35
  },
  hourly: {
    time: ['2026-04-29T15:00', '2026-04-29T16:00'],
    temperature_2m: [13.2, 12.8],
    apparent_temperature: [12.4, 11.9],
    precipitation_probability: [10, 20],
    precipitation: [0.4, 0.7],
    weather_code: [3, 2]
  },
  daily: {
    time: ['2026-04-29', '2026-04-30'],
    weather_code: [3, 61],
    temperature_2m_max: [15.1, 16.4],
    temperature_2m_min: [8.2, 9.1],
    precipitation_probability_max: [10, 60],
    precipitation_sum: [1.2, 6.5]
  }
};
