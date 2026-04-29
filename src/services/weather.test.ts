import { cityFixture, forecastApiResponseFixture } from '../test/fixtures';
import { mockJsonFetchResponse, resetFetchMock } from '../test/server-handlers';
import { getWeatherSnapshot } from './weather';

describe('getWeatherSnapshot', () => {
  beforeEach(() => {
    resetFetchMock();
  });

  it('maps current, hourly, daily, and details fields', async () => {
    mockJsonFetchResponse(forecastApiResponseFixture);

    const weather = await getWeatherSnapshot(cityFixture);

    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(weather.current.conditionLabel).toBeTruthy();
    expect(weather.hourly[0].feelsLike).toEqual(expect.any(Number));
    expect(weather.daily.length).toBeGreaterThan(0);
    expect(weather.details.windSpeed).toEqual(expect.any(Number));
  });
});
