import { render, screen } from '../test/render';
import { forecastApiResponseFixture } from '../test/fixtures';
import { mockJsonFetchResponse, resetFetchMock } from '../test/server-handlers';
import { LAST_CITY_STORAGE_KEY } from '../lib/storage';
import App from './App';

describe('App', () => {
  function renderApp() {
    const fetchMock = mockJsonFetchResponse(forecastApiResponseFixture);

    render(<App />);

    return fetchMock;
  }

  beforeEach(() => {
    localStorage.clear();
    resetFetchMock();
  });

  it('renders a weather app landmark and default loading copy', async () => {
    renderApp();

    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByText(/cargando tiempo/i)).toBeInTheDocument();
    expect(await screen.findByText(/^Burgos$/i)).toBeInTheDocument();
  });

  it('loads Burgos by default on first visit', async () => {
    const fetchMock = renderApp();

    expect(await screen.findByText(/^Burgos$/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining('latitude=42.3439'));
    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining('longitude=-3.6969'));
  });

  it('restores the last saved city on later visits', async () => {
    localStorage.setItem(
      LAST_CITY_STORAGE_KEY,
      JSON.stringify({
        name: 'Madrid',
        latitude: 40.4168,
        longitude: -3.7038,
        country: 'Spain'
      })
    );

    const fetchMock = renderApp();

    expect(await screen.findByText(/^Madrid$/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining('latitude=40.4168'));
    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining('longitude=-3.7038'));
  });
});
