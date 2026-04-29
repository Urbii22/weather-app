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
    expect(weather.current.conditionLabel).toBe('Cubierto');
    expect(weather.current.precipitationChance).toBe(35);
    expect(weather.current.high).toBe(15.1);
    expect(weather.current.low).toBe(8.2);
    expect(weather.hourly[0]).toEqual({
      time: '2026-04-29T15:00',
      temperature: 13.2,
      feelsLike: 12.4,
      precipitationChance: 10,
      precipitationAmount: 0.4,
      conditionCode: 3,
      conditionLabel: 'Cubierto'
    });
    expect(weather.daily[0]).toEqual({
      date: '2026-04-29',
      high: 15.1,
      low: 8.2,
      precipitationChance: 10,
      precipitationAmount: 1.2,
      conditionCode: 3,
      conditionLabel: 'Cubierto'
    });
    expect(weather.details.windSpeed).toBe(18.6);
  });
});
