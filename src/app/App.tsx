import { useEffect, useRef, useState } from 'react';

import type { City, WeatherSnapshot } from '../domain/types';
import { WeatherCharts } from '../features/charts/WeatherCharts';
import { CurrentWeatherHero } from '../features/current/CurrentWeatherHero';
import { DailyForecast } from '../features/daily/DailyForecast';
import { HourlyForecast } from '../features/hourly/HourlyForecast';
import { RadarPanel } from '../features/radar/RadarPanel';
import { SearchBar } from '../features/search/SearchBar';
import { getLastCity, saveLastCity } from '../lib/storage';
import { getWeatherSnapshot } from '../services/weather';
import './App.css';

type AppStatus = 'loading' | 'ready' | 'error';

const DEFAULT_CITY: City = {
  name: 'Burgos',
  latitude: 42.3439,
  longitude: -3.6969,
  country: 'Spain'
};

export default function App() {
  const [selectedCity, setSelectedCity] = useState<City>(() => getLastCity() ?? DEFAULT_CITY);
  const [status, setStatus] = useState<AppStatus>('loading');
  const [snapshot, setSnapshot] = useState<WeatherSnapshot | null>(null);
  const [refreshMinutes, setRefreshMinutes] = useState(2);
  const hasLoadedOnce = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function refreshWeather() {
      if (!hasLoadedOnce.current) {
        setStatus('loading');
      }

      try {
        const data = await getWeatherSnapshot(selectedCity);
        if (cancelled) {
          return;
        }

        setSnapshot(data);
        setStatus('ready');
        hasLoadedOnce.current = true;
        saveLastCity(selectedCity);
      } catch {
        if (cancelled) {
          return;
        }

        setStatus('error');
      }
    }

    void refreshWeather();
    const intervalId = window.setInterval(refreshWeather, refreshMinutes * 60 * 1000);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, [selectedCity, refreshMinutes]);

  return (
    <main className="app-shell">
      <div className="app-shell__inner">
        <section className="app-panel app-panel--search">
          <div className="app-panel__heading">
            <p className="eyebrow">Weather app</p>
            <h1>Consulta el tiempo por ciudad</h1>
          </div>
          <SearchBar onSelectCity={setSelectedCity} />
          <div className="live-controls">
            <span className="live-controls__label">Actualizacion</span>
            <div className="live-controls__actions">
              {[1, 2, 5].map((minutes) => (
                <button
                  key={minutes}
                  type="button"
                  className={`live-controls__chip ${refreshMinutes === minutes ? 'is-active' : ''}`}
                  onClick={() => setRefreshMinutes(minutes)}
                >
                  {minutes} min
                </button>
              ))}
            </div>
          </div>
        </section>
        {status === 'ready' && snapshot ? (
          <>
            <CurrentWeatherHero cityName={snapshot.city.name} current={snapshot.current} />
            <HourlyForecast items={snapshot.hourly} />
            <DailyForecast items={snapshot.daily} />
            <WeatherCharts hourly={snapshot.hourly} daily={snapshot.daily} />
            <RadarPanel city={snapshot.city} />
          </>
        ) : null}
      </div>
      {status === 'loading' ? <p className="app-feedback">Cargando tiempo...</p> : null}
      {status === 'error' ? <p className="app-feedback app-feedback--error">No se ha podido cargar el tiempo.</p> : null}
    </main>
  );
}
