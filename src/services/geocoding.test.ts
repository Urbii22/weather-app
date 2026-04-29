import { geocodingApiResponseFixture } from '../test/fixtures';
import { mockJsonFetchResponse, resetFetchMock } from '../test/server-handlers';
import { searchCities } from './geocoding';

describe('searchCities', () => {
  beforeEach(() => {
    resetFetchMock();
  });

  it('maps Open-Meteo geocoding results into City objects', async () => {
    mockJsonFetchResponse(geocodingApiResponseFixture);

    const cities = await searchCities('Burgos');

    expect(globalThis.fetch).toHaveBeenCalledWith(
      'https://geocoding-api.open-meteo.com/v1/search?name=Burgos&count=5&language=es&format=json'
    );
    expect(cities).toEqual([
      {
        name: 'Burgos',
        latitude: 42.3439,
        longitude: -3.6969,
        country: 'Spain'
      },
      {
        name: 'Burgos Airport',
        latitude: 42.3576,
        longitude: -3.6208,
        country: 'Spain'
      }
    ]);
  });

  it('returns an empty list when the provider omits results', async () => {
    mockJsonFetchResponse({});

    await expect(searchCities('Z')).resolves.toEqual([]);
  });
});
