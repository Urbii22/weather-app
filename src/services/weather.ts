import type {
  City,
  DailyWeather,
  HourlyWeather,
  WeatherSnapshot
} from '../domain/types';
import { FORECAST_URL } from '../lib/env';
import { weatherCodes } from '../lib/weatherCodes';

type ForecastPayload = {
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
    precipitation_probability: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    apparent_temperature: number[];
    precipitation_probability: number[];
    precipitation: number[];
    weather_code: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
    precipitation_sum: number[];
  };
};

function getConditionLabel(code: number) {
  return weatherCodes[code] ?? 'Condición desconocida';
}

function mapHourlyForecast(data: ForecastPayload['hourly']): HourlyWeather[] {
  return data.time.map((time, index) => ({
    time,
    temperature: data.temperature_2m[index],
    feelsLike: data.apparent_temperature[index],
    precipitationChance: data.precipitation_probability[index],
    precipitationAmount: data.precipitation[index],
    conditionCode: data.weather_code[index],
    conditionLabel: getConditionLabel(data.weather_code[index])
  }));
}

function mapDailyForecast(data: ForecastPayload['daily']): DailyWeather[] {
  return data.time.map((date, index) => ({
    date,
    high: data.temperature_2m_max[index],
    low: data.temperature_2m_min[index],
    precipitationChance: data.precipitation_probability_max[index],
    precipitationAmount: data.precipitation_sum[index],
    conditionCode: data.weather_code[index],
    conditionLabel: getConditionLabel(data.weather_code[index])
  }));
}

function mapForecastPayload(city: City, data: ForecastPayload): WeatherSnapshot {
  const hourly = mapHourlyForecast(data.hourly);
  const daily = mapDailyForecast(data.daily);

  return {
    city,
    current: {
      temperature: data.current.temperature_2m,
      feelsLike: data.current.apparent_temperature,
      conditionCode: data.current.weather_code,
      conditionLabel: getConditionLabel(data.current.weather_code),
      high: daily[0]?.high ?? data.current.temperature_2m,
      low: daily[0]?.low ?? data.current.temperature_2m,
      precipitationChance: data.current.precipitation_probability
    },
    hourly,
    daily,
    details: {
      windSpeed: data.current.wind_speed_10m
    }
  };
}

export async function getWeatherSnapshot(city: City): Promise<WeatherSnapshot> {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current:
      'temperature_2m,weather_code,apparent_temperature,wind_speed_10m,precipitation_probability',
    hourly: 'temperature_2m,apparent_temperature,precipitation_probability,precipitation,weather_code',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum',
    timezone: 'auto',
    forecast_days: '7'
  });

  const response = await fetch(`${FORECAST_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error('Unable to load weather');
  }

  const data = (await response.json()) as ForecastPayload;

  return mapForecastPayload(city, data);
}
