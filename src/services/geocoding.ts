import type { City } from '../domain/types';
import { GEOCODING_URL } from '../lib/env';

type GeocodingResult = {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
};

type GeocodingResponse = {
  results?: GeocodingResult[];
};

export async function searchCities(query: string): Promise<City[]> {
  const response = await fetch(
    `${GEOCODING_URL}?name=${encodeURIComponent(query)}&count=5&language=es&format=json`
  );

  if (!response.ok) {
    throw new Error('Unable to search cities');
  }

  const data = (await response.json()) as GeocodingResponse;

  return (data.results ?? []).map((item) => ({
    name: item.name,
    latitude: item.latitude,
    longitude: item.longitude,
    country: item.country
  }));
}
