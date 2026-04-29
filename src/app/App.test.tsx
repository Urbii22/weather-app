import { render, screen } from '../test/render';
import { forecastApiResponseFixture } from '../test/fixtures';
import { mockJsonFetchResponse, resetFetchMock } from '../test/server-handlers';
import { LAST_CITY_STORAGE_KEY } from '../lib/storage';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    resetFetchMock();
  });

  it('renders a weather app landmark and default loading copy', async () => {
    mockJsonFetchResponse(forecastApiResponseFixture);

    render(<App />);

    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByText(/cargando tiempo/i)).toBeInTheDocument();
    expect(await screen.findByText(/Burgos/i)).toBeInTheDocument();
  });

  it('loads Burgos by default on first visit', async () => {
    mockJsonFetchResponse(forecastApiResponseFixture);

    render(<App />);

    expect(await screen.findByText(/Burgos/i)).toBeInTheDocument();
  });

  it('restores the last saved city on later visits', async () => {
    mockJsonFetchResponse(forecastApiResponseFixture);
    localStorage.setItem(
      LAST_CITY_STORAGE_KEY,
      JSON.stringify({
        name: 'Madrid',
        latitude: 40.4168,
        longitude: -3.7038,
        country: 'Spain'
      })
    );

    render(<App />);

    expect(await screen.findByText(/Madrid/i)).toBeInTheDocument();
  });
});
