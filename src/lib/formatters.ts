export function formatTemperature(value: number) {
  return `${Math.round(value)}°`;
}

export function formatHourLabel(value: string) {
  return new Intl.DateTimeFormat('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date(value));
}
