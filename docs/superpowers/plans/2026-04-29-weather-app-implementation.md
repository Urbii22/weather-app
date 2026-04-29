# Weather App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive weather web app for Burgos-first usage with manual city search, current conditions, hourly and daily forecasts, a radar module, last-city persistence, and a premium but highly readable interface.

**Architecture:** Create a Vite-based React + TypeScript app with a small domain layer for weather/geocoding services, feature-focused UI components for each weather module, and local persistence for the last searched city. Use Open-Meteo for forecast data and a separate modular radar embed path so the radar can evolve independently without coupling the whole app to a single provider.

**Tech Stack:** Vite, React, TypeScript, Vitest, React Testing Library, Open-Meteo APIs, CSS variables with custom fonts, localStorage

---

## File Structure

- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.app.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/app/App.tsx`
- Create: `src/app/App.test.tsx`
- Create: `src/app/App.css`
- Create: `src/app/types.ts`
- Create: `src/lib/env.ts`
- Create: `src/lib/storage.ts`
- Create: `src/lib/formatters.ts`
- Create: `src/lib/weatherCodes.ts`
- Create: `src/services/geocoding.ts`
- Create: `src/services/weather.ts`
- Create: `src/services/radar.ts`
- Create: `src/features/search/SearchBar.tsx`
- Create: `src/features/search/SearchBar.test.tsx`
- Create: `src/features/current/CurrentWeatherHero.tsx`
- Create: `src/features/current/CurrentWeatherHero.test.tsx`
- Create: `src/features/hourly/HourlyForecast.tsx`
- Create: `src/features/hourly/HourlyForecast.test.tsx`
- Create: `src/features/daily/DailyForecast.tsx`
- Create: `src/features/daily/DailyForecast.test.tsx`
- Create: `src/features/details/WeatherDetails.tsx`
- Create: `src/features/details/WeatherDetails.test.tsx`
- Create: `src/features/radar/RadarPanel.tsx`
- Create: `src/features/radar/RadarPanel.test.tsx`
- Create: `src/features/status/LoadingState.tsx`
- Create: `src/features/status/ErrorState.tsx`
- Create: `src/test/setup.ts`
- Create: `src/test/fixtures.ts`
- Create: `src/test/render.tsx`
- Create: `src/test/server-handlers.ts`
- Create: `.gitignore`
- Create: `README.md`

## Provider Decisions Locked In

- Use Open-Meteo geocoding API for manual city search.
- Use Open-Meteo forecast API for current, hourly, and daily weather data.
- Use a separate `radar.ts` adapter to provide a stable embed URL or source configuration for radar.
- Default city seed: `Burgos`.
- Persistence key: `weather-app:last-city`.

## Task 1: Scaffold the app shell and test tooling

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.app.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `index.html`
- Create: `.gitignore`
- Create: `src/main.tsx`
- Create: `src/app/App.tsx`
- Create: `src/app/App.test.tsx`
- Create: `src/test/setup.ts`
- Create: `src/test/render.tsx`

- [ ] **Step 1: Write the failing app shell test**

```tsx
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders a weather app landmark and default loading copy', () => {
    render(<App />);

    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByText(/cargando tiempo/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --runInBand src/app/App.test.tsx`
Expected: FAIL with module or component missing errors

- [ ] **Step 3: Add the minimal scaffold and test setup**

```json
{
  "name": "weather-app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.2.0",
    "@testing-library/user-event": "^14.6.1",
    "@types/react": "^19.0.10",
    "@types/react-dom": "^19.0.4",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "^5.7.2",
    "vite": "^6.0.5",
    "vitest": "^2.1.8"
  }
}
```

```tsx
export default function App() {
  return (
    <main>
      <p>Cargando tiempo...</p>
    </main>
  );
}
```

```tsx
import '@testing-library/jest-dom';
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --runInBand src/app/App.test.tsx`
Expected: PASS with `1 passed`

- [ ] **Step 5: Commit**

```bash
git add package.json tsconfig.json tsconfig.app.json tsconfig.node.json vite.config.ts index.html .gitignore src/main.tsx src/app/App.tsx src/app/App.test.tsx src/test/setup.ts src/test/render.tsx
git commit -m "chore: scaffold weather app"
```

## Task 2: Define domain types, formatters, and storage helpers

**Files:**
- Create: `src/app/types.ts`
- Create: `src/lib/storage.ts`
- Create: `src/lib/formatters.ts`
- Create: `src/lib/weatherCodes.ts`
- Create: `src/test/fixtures.ts`
- Modify: `src/app/App.test.tsx`

- [ ] **Step 1: Write failing tests for storage and formatter helpers**

```tsx
import { getLastCity, saveLastCity } from '../lib/storage';
import { formatTemperature, formatHourLabel } from '../lib/formatters';

describe('storage helpers', () => {
  it('returns null when no city was saved', () => {
    expect(getLastCity()).toBeNull();
  });

  it('round-trips the last city', () => {
    saveLastCity({ name: 'Burgos', latitude: 42.3439, longitude: -3.6969, country: 'Spain' });

    expect(getLastCity()?.name).toBe('Burgos');
  });
});

describe('formatters', () => {
  it('formats rounded celsius temperatures', () => {
    expect(formatTemperature(12.6)).toBe('13°');
  });

  it('formats hourly labels in 24-hour time', () => {
    expect(formatHourLabel('2026-04-29T15:00')).toBe('15:00');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --runInBand src/app/App.test.tsx`
Expected: FAIL with missing helper exports

- [ ] **Step 3: Implement shared types and utilities**

```ts
export type City = {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
};

export type CurrentWeather = {
  temperature: number;
  feelsLike: number;
  conditionLabel: string;
  conditionCode: number;
  high: number;
  low: number;
  precipitationChance: number;
};
```

```ts
const STORAGE_KEY = 'weather-app:last-city';

export function saveLastCity(city: City) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(city));
}

export function getLastCity(): City | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as City) : null;
}
```

```ts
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
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- --runInBand src/app/App.test.tsx`
Expected: PASS with formatter and storage specs passing

- [ ] **Step 5: Commit**

```bash
git add src/app/types.ts src/lib/storage.ts src/lib/formatters.ts src/lib/weatherCodes.ts src/test/fixtures.ts src/app/App.test.tsx
git commit -m "feat: add weather domain helpers"
```

## Task 3: Build geocoding and weather service adapters

**Files:**
- Create: `src/lib/env.ts`
- Create: `src/services/geocoding.ts`
- Create: `src/services/weather.ts`
- Create: `src/test/server-handlers.ts`
- Modify: `src/test/fixtures.ts`

- [ ] **Step 1: Write failing tests for geocoding and weather mapping**

```ts
import { searchCities } from '../services/geocoding';
import { getWeatherSnapshot } from '../services/weather';

describe('searchCities', () => {
  it('maps Open-Meteo geocoding results into City objects', async () => {
    const cities = await searchCities('Burgos');
    expect(cities[0]).toMatchObject({ name: 'Burgos', country: 'Spain' });
  });
});

describe('getWeatherSnapshot', () => {
  it('maps current, hourly, daily, and details fields', async () => {
    const weather = await getWeatherSnapshot({ name: 'Burgos', latitude: 42.3439, longitude: -3.6969, country: 'Spain' });

    expect(weather.current.conditionLabel).toBeTruthy();
    expect(weather.hourly[0].feelsLike).toEqual(expect.any(Number));
    expect(weather.daily.length).toBeGreaterThan(0);
    expect(weather.details.windSpeed).toEqual(expect.any(Number));
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- --runInBand src/services`
Expected: FAIL with missing service modules

- [ ] **Step 3: Implement API adapters with explicit mapping**

```ts
const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export async function searchCities(query: string): Promise<City[]> {
  const response = await fetch(`${GEOCODE_URL}?name=${encodeURIComponent(query)}&count=5&language=es&format=json`);
  if (!response.ok) throw new Error('Unable to search cities');

  const data = await response.json();
  return (data.results ?? []).map((item: any) => ({
    name: item.name,
    latitude: item.latitude,
    longitude: item.longitude,
    country: item.country
  }));
}
```

```ts
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export async function getWeatherSnapshot(city: City): Promise<WeatherSnapshot> {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: 'temperature_2m,weather_code,apparent_temperature',
    hourly: 'temperature_2m,apparent_temperature,precipitation_probability,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'auto',
    forecast_days: '7'
  });

  const response = await fetch(`${FORECAST_URL}?${params.toString()}`);
  if (!response.ok) throw new Error('Unable to load weather');

  const data = await response.json();
  return mapForecastPayload(city, data);
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- --runInBand src/services`
Expected: PASS with search and weather adapter tests passing

- [ ] **Step 5: Commit**

```bash
git add src/lib/env.ts src/services/geocoding.ts src/services/weather.ts src/test/server-handlers.ts src/test/fixtures.ts
git commit -m "feat: add weather and geocoding services"
```

## Task 4: Create the application state flow for default Burgos and last-city restore

**Files:**
- Modify: `src/app/App.tsx`
- Modify: `src/app/App.test.tsx`
- Modify: `src/lib/storage.ts`
- Modify: `src/app/types.ts`

- [ ] **Step 1: Write failing integration tests for initial city selection**

```tsx
it('loads Burgos by default on first visit', async () => {
  render(<App />);
  expect(await screen.findByText(/Burgos/i)).toBeInTheDocument();
});

it('restores the last saved city on later visits', async () => {
  localStorage.setItem('weather-app:last-city', JSON.stringify({
    name: 'Madrid',
    latitude: 40.4168,
    longitude: -3.7038,
    country: 'Spain'
  }));

  render(<App />);
  expect(await screen.findByText(/Madrid/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- --runInBand src/app/App.test.tsx`
Expected: FAIL because the app still renders only the loading shell

- [ ] **Step 3: Implement loading state, default city seed, and weather boot flow**

```tsx
const DEFAULT_CITY: City = {
  name: 'Burgos',
  latitude: 42.3439,
  longitude: -3.6969,
  country: 'Spain'
};

export default function App() {
  const [selectedCity, setSelectedCity] = useState<City>(() => getLastCity() ?? DEFAULT_CITY);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [snapshot, setSnapshot] = useState<WeatherSnapshot | null>(null);

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');

    getWeatherSnapshot(selectedCity)
      .then((data) => {
        if (cancelled) return;
        setSnapshot(data);
        setStatus('ready');
        saveLastCity(selectedCity);
      })
      .catch(() => {
        if (cancelled) return;
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [selectedCity]);
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- --runInBand src/app/App.test.tsx`
Expected: PASS with Burgos-first and last-city restore tests passing

- [ ] **Step 5: Commit**

```bash
git add src/app/App.tsx src/app/App.test.tsx src/lib/storage.ts src/app/types.ts
git commit -m "feat: restore default and saved city state"
```

## Task 5: Build the manual city search workflow

**Files:**
- Create: `src/features/search/SearchBar.tsx`
- Create: `src/features/search/SearchBar.test.tsx`
- Modify: `src/app/App.tsx`

- [ ] **Step 1: Write failing tests for manual search**

```tsx
import userEvent from '@testing-library/user-event';

it('lets the user search and switch cities', async () => {
  const user = userEvent.setup();
  render(<App />);

  const input = await screen.findByRole('searchbox', { name: /buscar ciudad/i });
  await user.clear(input);
  await user.type(input, 'Madrid');
  await user.click(screen.getByRole('button', { name: /buscar/i }));

  expect(await screen.findByText(/Madrid/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- --runInBand src/features/search/SearchBar.test.tsx src/app/App.test.tsx`
Expected: FAIL with missing search component and interactions

- [ ] **Step 3: Implement the search component and selection flow**

```tsx
type SearchBarProps = {
  onSelectCity: (city: City) => void;
};

export function SearchBar({ onSelectCity }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const cities = await searchCities(query);
    setResults(cities);
    if (cities[0]) onSelectCity(cities[0]);
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Buscar ciudad">
      <input
        aria-label="Buscar ciudad"
        role="searchbox"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- --runInBand src/features/search/SearchBar.test.tsx src/app/App.test.tsx`
Expected: PASS with manual city search covered

- [ ] **Step 5: Commit**

```bash
git add src/features/search/SearchBar.tsx src/features/search/SearchBar.test.tsx src/app/App.tsx
git commit -m "feat: add manual city search"
```

## Task 6: Build the premium current weather hero

**Files:**
- Create: `src/features/current/CurrentWeatherHero.tsx`
- Create: `src/features/current/CurrentWeatherHero.test.tsx`
- Modify: `src/app/App.tsx`
- Create: `src/app/App.css`

- [ ] **Step 1: Write failing tests for the hero module**

```tsx
it('shows city, current temperature, feels-like, and day summary', () => {
  render(
    <CurrentWeatherHero
      cityName="Burgos"
      current={{
        temperature: 14,
        feelsLike: 11,
        conditionLabel: 'Nublado',
        conditionCode: 3,
        high: 17,
        low: 8,
        precipitationChance: 35
      }}
    />
  );

  expect(screen.getByText('Burgos')).toBeInTheDocument();
  expect(screen.getByText('14°')).toBeInTheDocument();
  expect(screen.getByText(/sensación 11°/i)).toBeInTheDocument();
  expect(screen.getByText(/máx 17°/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- --runInBand src/features/current/CurrentWeatherHero.test.tsx`
Expected: FAIL with missing component

- [ ] **Step 3: Implement the hero component and atmospheric styling**

```tsx
export function CurrentWeatherHero({ cityName, current }: CurrentWeatherHeroProps) {
  return (
    <section className={`hero hero--code-${current.conditionCode}`}>
      <p className="eyebrow">Tiempo ahora</p>
      <h1>{cityName}</h1>
      <div className="hero__temp">{formatTemperature(current.temperature)}</div>
      <p>{current.conditionLabel}</p>
      <p>Sensación {formatTemperature(current.feelsLike)}</p>
      <p>Máx {formatTemperature(current.high)} / mín {formatTemperature(current.low)}</p>
      <p>Lluvia {current.precipitationChance}%</p>
    </section>
  );
}
```

```css
:root {
  --bg-start: #0f2742;
  --bg-end: #4d7ea8;
  --card-bg: rgba(255, 255, 255, 0.12);
  --text-main: #f7fbff;
  --text-muted: rgba(247, 251, 255, 0.72);
}

.hero {
  border-radius: 28px;
  padding: 2rem;
  background:
    radial-gradient(circle at top right, rgba(255,255,255,0.18), transparent 32%),
    linear-gradient(135deg, var(--bg-start), var(--bg-end));
  color: var(--text-main);
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- --runInBand src/features/current/CurrentWeatherHero.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/features/current/CurrentWeatherHero.tsx src/features/current/CurrentWeatherHero.test.tsx src/app/App.tsx src/app/App.css
git commit -m "feat: add current weather hero"
```

## Task 7: Build the hourly forecast with feels-like per hour

**Files:**
- Create: `src/features/hourly/HourlyForecast.tsx`
- Create: `src/features/hourly/HourlyForecast.test.tsx`
- Modify: `src/app/App.tsx`
- Modify: `src/app/App.css`

- [ ] **Step 1: Write failing tests for hourly rows**

```tsx
it('shows hour, temperature, feels-like, precipitation, and condition', () => {
  render(
    <HourlyForecast
      items={[
        {
          time: '2026-04-29T15:00',
          temperature: 13,
          feelsLike: 11,
          precipitationChance: 45,
          conditionLabel: 'Lluvia débil',
          conditionCode: 61
        }
      ]}
    />
  );

  expect(screen.getByText('15:00')).toBeInTheDocument();
  expect(screen.getByText('13°')).toBeInTheDocument();
  expect(screen.getByText(/sensación 11°/i)).toBeInTheDocument();
  expect(screen.getByText(/45%/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- --runInBand src/features/hourly/HourlyForecast.test.tsx`
Expected: FAIL with missing component

- [ ] **Step 3: Implement the hourly forecast strip**

```tsx
export function HourlyForecast({ items }: HourlyForecastProps) {
  return (
    <section aria-labelledby="hourly-title">
      <div className="section-heading">
        <h2 id="hourly-title">Próximas horas</h2>
      </div>
      <div className="hourly-strip">
        {items.map((item) => (
          <article key={item.time} className="hour-card">
            <p>{formatHourLabel(item.time)}</p>
            <strong>{formatTemperature(item.temperature)}</strong>
            <p>Sensación {formatTemperature(item.feelsLike)}</p>
            <p>{item.precipitationChance}% lluvia</p>
            <p>{item.conditionLabel}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- --runInBand src/features/hourly/HourlyForecast.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/features/hourly/HourlyForecast.tsx src/features/hourly/HourlyForecast.test.tsx src/app/App.tsx src/app/App.css
git commit -m "feat: add hourly forecast strip"
```

## Task 8: Build the multi-day forecast and details panels

**Files:**
- Create: `src/features/daily/DailyForecast.tsx`
- Create: `src/features/daily/DailyForecast.test.tsx`
- Create: `src/features/details/WeatherDetails.tsx`
- Create: `src/features/details/WeatherDetails.test.tsx`
- Modify: `src/app/App.tsx`
- Modify: `src/app/App.css`

- [ ] **Step 1: Write failing tests for daily forecast and details**

```tsx
it('shows daily highs, lows, and precipitation', () => {
  render(
    <DailyForecast
      items={[{ date: '2026-04-30', conditionLabel: 'Soleado', conditionCode: 1, high: 20, low: 7, precipitationChance: 10 }]}
    />
  );

  expect(screen.getByText(/20°/i)).toBeInTheDocument();
  expect(screen.getByText(/7°/i)).toBeInTheDocument();
  expect(screen.getByText(/10%/i)).toBeInTheDocument();
});

it('shows secondary weather metrics cleanly', () => {
  render(<WeatherDetails details={{ humidity: 58, windSpeed: 14, uvIndex: 5, pressure: 1016, visibility: 10 }} />);
  expect(screen.getByText(/humedad/i)).toBeInTheDocument();
  expect(screen.getByText(/58%/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- --runInBand src/features/daily/DailyForecast.test.tsx src/features/details/WeatherDetails.test.tsx`
Expected: FAIL with missing components

- [ ] **Step 3: Implement the daily and details sections**

```tsx
export function DailyForecast({ items }: DailyForecastProps) {
  return (
    <section aria-labelledby="daily-title">
      <h2 id="daily-title">Próximos días</h2>
      <div className="daily-list">
        {items.map((item) => (
          <article key={item.date} className="daily-row">
            <span>{formatDayLabel(item.date)}</span>
            <span>{item.conditionLabel}</span>
            <span>{formatTemperature(item.low)}</span>
            <span>{formatTemperature(item.high)}</span>
            <span>{item.precipitationChance}%</span>
          </article>
        ))}
      </div>
    </section>
  );
}
```

```tsx
export function WeatherDetails({ details }: WeatherDetailsProps) {
  return (
    <section aria-labelledby="details-title">
      <h2 id="details-title">Detalles</h2>
      <dl className="details-grid">
        <div><dt>Humedad</dt><dd>{details.humidity}%</dd></div>
        <div><dt>Viento</dt><dd>{details.windSpeed} km/h</dd></div>
        <div><dt>UV</dt><dd>{details.uvIndex}</dd></div>
        <div><dt>Presión</dt><dd>{details.pressure} hPa</dd></div>
        <div><dt>Visibilidad</dt><dd>{details.visibility} km</dd></div>
      </dl>
    </section>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- --runInBand src/features/daily/DailyForecast.test.tsx src/features/details/WeatherDetails.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/features/daily/DailyForecast.tsx src/features/daily/DailyForecast.test.tsx src/features/details/WeatherDetails.tsx src/features/details/WeatherDetails.test.tsx src/app/App.tsx src/app/App.css
git commit -m "feat: add daily forecast and detail panels"
```

## Task 9: Add the radar module with graceful degradation

**Files:**
- Create: `src/services/radar.ts`
- Create: `src/features/radar/RadarPanel.tsx`
- Create: `src/features/radar/RadarPanel.test.tsx`
- Modify: `src/app/App.tsx`
- Modify: `src/app/App.css`

- [ ] **Step 1: Write failing tests for radar presence and fallback**

```tsx
it('renders a radar panel with embedded source when available', () => {
  render(<RadarPanel cityName="Burgos" radarUrl="https://example.com/radar" />);
  expect(screen.getByTitle(/radar/i)).toBeInTheDocument();
});

it('shows a local warning when radar source is unavailable', () => {
  render(<RadarPanel cityName="Burgos" radarUrl={null} />);
  expect(screen.getByText(/radar no disponible/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- --runInBand src/features/radar/RadarPanel.test.tsx`
Expected: FAIL with missing component

- [ ] **Step 3: Implement a modular radar provider and panel**

```ts
export function getRadarEmbedUrl(city: City) {
  const bounds = `${city.latitude - 1},${city.longitude - 1},${city.latitude + 1},${city.longitude + 1}`;
  return `https://embed.windy.com/embed2.html?lat=${city.latitude}&lon=${city.longitude}&zoom=7&level=surface&overlay=radar&marker=true`;
}
```

```tsx
export function RadarPanel({ cityName, radarUrl }: RadarPanelProps) {
  return (
    <section aria-labelledby="radar-title" className="radar-panel">
      <h2 id="radar-title">Radar en tiempo real</h2>
      {radarUrl ? (
        <iframe title={`Radar ${cityName}`} src={radarUrl} loading="lazy" />
      ) : (
        <p>Radar no disponible en este momento.</p>
      )}
    </section>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- --runInBand src/features/radar/RadarPanel.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/services/radar.ts src/features/radar/RadarPanel.tsx src/features/radar/RadarPanel.test.tsx src/app/App.tsx src/app/App.css
git commit -m "feat: add radar panel"
```

## Task 10: Add loading, error, and unresolved-city states

**Files:**
- Create: `src/features/status/LoadingState.tsx`
- Create: `src/features/status/ErrorState.tsx`
- Modify: `src/features/search/SearchBar.tsx`
- Modify: `src/app/App.tsx`
- Modify: `src/app/App.test.tsx`

- [ ] **Step 1: Write failing tests for app state transitions**

```tsx
it('shows a friendly error state when weather loading fails', async () => {
  server.use(http.get('https://api.open-meteo.com/v1/forecast', () => HttpResponse.json({}, { status: 500 })));
  render(<App />);
  expect(await screen.findByText(/no se pudo cargar el tiempo/i)).toBeInTheDocument();
});

it('shows a search-level message when no city matches', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(await screen.findByRole('searchbox', { name: /buscar ciudad/i }), 'zzzz');
  await user.click(screen.getByRole('button', { name: /buscar/i }));
  expect(await screen.findByText(/no se encontraron ciudades/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- --runInBand src/app/App.test.tsx src/features/search/SearchBar.test.tsx`
Expected: FAIL with missing error components or unhandled states

- [ ] **Step 3: Implement explicit status components and empty search handling**

```tsx
export function LoadingState() {
  return <p aria-live="polite">Cargando tiempo...</p>;
}

export function ErrorState() {
  return <p role="alert">No se pudo cargar el tiempo. Intenta de nuevo en unos minutos.</p>;
}
```

```tsx
if (cities.length === 0) {
  setResults([]);
  setError('No se encontraron ciudades.');
  return;
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- --runInBand src/app/App.test.tsx src/features/search/SearchBar.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/features/status/LoadingState.tsx src/features/status/ErrorState.tsx src/features/search/SearchBar.tsx src/app/App.tsx src/app/App.test.tsx
git commit -m "feat: add loading and error states"
```

## Task 11: Finish responsive layout, visual polish, and documentation

**Files:**
- Modify: `src/app/App.css`
- Modify: `src/app/App.tsx`
- Create: `README.md`

- [ ] **Step 1: Write the failing visual verification checklist**

```md
- Mobile viewport shows hero, hourly strip, daily list, radar, and details in a single clear column
- Desktop viewport shows stronger editorial layout with radar and forecast blocks balanced
- Search remains visible above the fold
- Hourly cards remain horizontally scrollable on narrow screens
- Color contrast remains readable on hero and cards
```

- [ ] **Step 2: Run build and manual responsive verification**

Run: `npm run build`
Expected: PASS with generated production bundle

Run: `npm run dev`
Expected: Local app opens and supports manual mobile and desktop verification

- [ ] **Step 3: Implement final CSS layout rules and README**

```css
.app-shell {
  min-height: 100vh;
  padding: 1.25rem;
  background:
    radial-gradient(circle at top left, rgba(120, 170, 220, 0.18), transparent 30%),
    linear-gradient(180deg, #07111f 0%, #0d1e33 100%);
}

.app-grid {
  display: grid;
  gap: 1rem;
}

@media (min-width: 960px) {
  .app-grid {
    grid-template-columns: 1.3fr 0.9fr;
    align-items: start;
  }
}
```

```md
# Weather App

## Scripts

- `npm install`
- `npm run dev`
- `npm test`
- `npm run build`

## Data Sources

- Open-Meteo geocoding
- Open-Meteo forecast
- Radar embed provider configured in `src/services/radar.ts`
```

- [ ] **Step 4: Run final verification**

Run: `npm test`
Expected: PASS with all tests green

Run: `npm run build`
Expected: PASS with production build succeeding

- [ ] **Step 5: Commit**

```bash
git add src/app/App.css src/app/App.tsx README.md
git commit -m "feat: finish responsive weather experience"
```

## Spec Coverage Check

- Default Burgos behavior: covered in Task 4
- Last searched city persistence: covered in Task 2 and Task 4
- Manual search: covered in Task 5
- Current conditions hero: covered in Task 6
- Hourly forecast with feels-like by hour: covered in Task 7
- Daily forecast: covered in Task 8
- Radar prominence and graceful fallback: covered in Task 9
- Supporting metrics: covered in Task 8
- Error handling: covered in Task 10
- Responsive premium UI: covered in Task 11

## Notes and Assumptions

- This plan assumes `Open-Meteo` remains reachable without API key requirements for the targeted fields.
- The radar is intentionally modular because free radar support varies across providers and embeds.
- Because the repository is currently empty, the plan includes initial scaffolding rather than modifying an existing app.
- The earlier spec commit could not be created because git identity is not configured locally; implementation commits will need `git config user.name` and `git config user.email` before execution.
