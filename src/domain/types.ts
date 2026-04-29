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
