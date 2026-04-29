import { useEffect, useState } from 'react';

import type { City, WeatherSnapshot } from '../domain/types';
import { SearchBar } from '../features/search/SearchBar';
import { getLastCity, saveLastCity } from '../lib/storage';
import { getWeatherSnapshot } from '../services/weather';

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
    <main>
      <SearchBar onSelectCity={setSelectedCity} />
      {status === 'ready' && snapshot ? <p>{snapshot.city.name}</p> : null}
      {status === 'loading' ? <p>Cargando tiempo...</p> : null}
      {status === 'error' ? <p>No se ha podido cargar el tiempo.</p> : null}
    </main>
  );
}
