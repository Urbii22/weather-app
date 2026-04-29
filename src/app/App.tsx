import { useEffect, useState } from 'react';

import type { City, WeatherSnapshot } from '../domain/types';
import { CurrentWeatherHero } from '../features/current/CurrentWeatherHero';
import { HourlyForecast } from '../features/hourly/HourlyForecast';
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

  useEffect(() => {
    let cancelled = false;

    setStatus('loading');

    getWeatherSnapshot(selectedCity)
      .then((data) => {
        if (cancelled) {
          return;
        }

        setSnapshot(data);
        setStatus('ready');
        saveLastCity(selectedCity);
      })
      .catch(() => {
        if (cancelled) {
          return;
        }

        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [selectedCity]);

  return (
    <main className="app-shell">
      <div className="app-shell__inner">
        <section className="app-panel">
          <SearchBar onSelectCity={setSelectedCity} />
        </section>
        {status === 'ready' && snapshot ? (
          <>
            <CurrentWeatherHero cityName={snapshot.city.name} current={snapshot.current} />
            <HourlyForecast items={snapshot.hourly} />
          </>
        ) : null}
      </div>
      {status === 'loading' ? <p>Cargando tiempo...</p> : null}
      {status === 'error' ? <p>No se ha podido cargar el tiempo.</p> : null}
    </main>
  );
}
