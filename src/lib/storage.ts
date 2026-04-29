import type { City } from '../app/types';

const STORAGE_KEY = 'weather-app:last-city';

export function saveLastCity(city: City) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(city));
}

export function getLastCity(): City | null {
  const raw = localStorage.getItem(STORAGE_KEY);

  return raw ? (JSON.parse(raw) as City) : null;
}
