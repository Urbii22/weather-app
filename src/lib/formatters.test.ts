import { formatDayLabel, formatHourLabel, formatTemperature } from './formatters';

describe('formatters', () => {
  it('formats rounded celsius temperatures', () => {
    expect(formatTemperature(12.6)).toBe('13\u00B0');
  });

  it('formats hourly labels in 24-hour time', () => {
    expect(formatHourLabel('2026-04-29T15:00')).toBe('15:00');
  });

  it('formats daily labels in short localized format', () => {
    expect(formatDayLabel('2026-04-29')).toMatch(/29/);
  });
});
