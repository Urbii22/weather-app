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
  }

  return (
    <div className="search">
      <form className="search__form" onSubmit={handleSubmit} aria-label="Buscar ciudad">
        <input
          className="search__input"
          aria-label="Buscar ciudad"
          role="searchbox"
          placeholder="Ejemplo: Madrid"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button className="search__button" type="submit">
          Buscar
        </button>
      </form>
      {results.length > 0 ? (
        <ul className="search__results" aria-label="Resultados de busqueda">
          {results.map((city) => (
            <li key={`${city.name}-${city.latitude}-${city.longitude}`}>
              <button className="search__result-button" type="button" onClick={() => onSelectCity(city)}>
                {city.name}, {city.country}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
