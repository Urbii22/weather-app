export type City = {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
};

export type CurrentWeather = {
  temperature: number;
  feelsLike: number;
  conditionLabel: string;
  conditionCode: number;
  high: number;
  low: number;
  precipitationChance: number;
};

export type HourlyWeather = {
  time: string;
  temperature: number;
  feelsLike: number;
  precipitationChance: number;
  precipitationAmount: number;
  conditionLabel: string;
  conditionCode: number;
};

export type DailyWeather = {
  date: string;
  high: number;
  low: number;
  precipitationChance: number;
  precipitationAmount: number;
  conditionLabel: string;
  conditionCode: number;
};

export type WeatherDetails = {
  windSpeed: number;
};

export type WeatherSnapshot = {
  city: City;
  current: CurrentWeather;
  hourly: HourlyWeather[];
  daily: DailyWeather[];
  details: WeatherDetails;
};
