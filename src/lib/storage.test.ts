import { cityFixture } from '../test/fixtures';
import { getLastCity, saveLastCity } from './storage';

describe('storage helpers', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns null when no city was saved', () => {
    expect(getLastCity()).toBeNull();
  });

  it('round-trips the last city', () => {
    saveLastCity(cityFixture);

    expect(getLastCity()?.name).toBe('Burgos');
  });

  it('returns null when stored data is malformed JSON', () => {
    localStorage.setItem('weather-app:last-city', '{');

    expect(getLastCity()).toBeNull();
  });

  it('returns null when stored data does not match the minimum city shape', () => {
    localStorage.setItem(
      'weather-app:last-city',
      JSON.stringify({ name: 'Burgos', latitude: '42.3439' })
    );

    expect(getLastCity()).toBeNull();
  });
});
