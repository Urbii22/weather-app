import { type FormEvent, useState } from 'react';

import type { City } from '../../domain/types';
import { searchCities } from '../../services/geocoding';

type SearchBarProps = {
  onSelectCity: (city: City) => void;
};

export function SearchBar({ onSelectCity }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedQuery = query.trim();

    if (!normalizedQuery) {
      setResults([]);
      return;
    }

    const cities = await searchCities(normalizedQuery);
    setResults(cities);

    if (cities[0]) {
      onSelectCity(cities[0]);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} aria-label="Buscar ciudad">
        <input
          aria-label="Buscar ciudad"
          role="searchbox"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit">Buscar</button>
      </form>
      {results.length > 0 ? (
        <ul aria-label="Resultados de busqueda">
          {results.map((city) => (
            <li key={`${city.name}-${city.latitude}-${city.longitude}`}>
              <button type="button" onClick={() => onSelectCity(city)}>
                {city.name}, {city.country}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}
