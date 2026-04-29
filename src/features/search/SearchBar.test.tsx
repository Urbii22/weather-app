import userEvent from '@testing-library/user-event';
import { render, screen } from '../../test/render';
import { forecastApiResponseFixture, geocodingApiResponseFixture } from '../../test/fixtures';
import App from '../../app/App';
import { resetFetchMock } from '../../test/server-handlers';

function mockSearchAndWeatherFlow() {
  const fetchMock = vi.fn(async (input: string | URL | Request) => {
    const url = String(input);

    if (url.includes('geocoding-api')) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          results: [
            {
              ...geocodingApiResponseFixture.results[0],
              name: 'Madrid',
              latitude: 40.4168,
              longitude: -3.7038,
              country: 'Spain'
            }
          ]
        })
      };
    }

    return {
      ok: true,
      status: 200,
      json: async () => forecastApiResponseFixture
    };
  });

  vi.stubGlobal('fetch', fetchMock);

  return fetchMock;
}

describe('SearchBar', () => {
  beforeEach(() => {
    localStorage.clear();
    resetFetchMock();
  });

  it('lets the user search and switch cities', async () => {
    const user = userEvent.setup();
    const fetchMock = mockSearchAndWeatherFlow();

    render(<App />);

    const input = await screen.findByRole('searchbox', { name: /buscar ciudad/i });
    await user.clear(input);
    await user.type(input, 'Madrid');
    await user.click(screen.getByRole('button', { name: /buscar/i }));

    expect(await screen.findByRole('button', { name: /Madrid, Spain/i })).toBeInTheDocument();
    expect(screen.getByText(/^Burgos$/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining('name=Madrid'));

    await user.click(screen.getByRole('button', { name: /Madrid, Spain/i }));

    expect(await screen.findByText(/^Madrid$/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining('latitude=40.4168'));
    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining('longitude=-3.7038'));
  });
});
