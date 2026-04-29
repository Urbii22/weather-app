import { formatHourLabel, formatTemperature } from './formatters';

describe('formatters', () => {
  it('formats rounded celsius temperatures', () => {
    expect(formatTemperature(12.6)).toBe('13°');
  });

  it('formats hourly labels in 24-hour time', () => {
    expect(formatHourLabel('2026-04-29T15:00')).toBe('15:00');
  });
});
