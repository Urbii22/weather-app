import type { City } from '../domain/types';

export const LAST_CITY_STORAGE_KEY = 'weather-app:last-city';

function isCity(value: unknown): value is City {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const city = value as Record<string, unknown>;

  return (
    typeof city.name === 'string' &&
    typeof city.latitude === 'number' &&
    typeof city.longitude === 'number' &&
    typeof city.country === 'string'
  );
}

export function saveLastCity(city: City) {
  localStorage.setItem(LAST_CITY_STORAGE_KEY, JSON.stringify(city));
}

export function getLastCity(): City | null {
  const raw = localStorage.getItem(LAST_CITY_STORAGE_KEY);

  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as unknown;

    return isCity(parsed) ? parsed : null;
  } catch {
    return null;
  }
}
