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
    expect(cities[0]).toMatchObject({ name: 'Burgos', country: 'Spain' });
  });
});
