type JsonResponseOptions = {
  ok?: boolean;
  status?: number;
};

export function mockJsonFetchResponse(body: unknown, options: JsonResponseOptions = {}) {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: options.ok ?? true,
    status: options.status ?? 200,
    json: async () => body
  });

  vi.stubGlobal('fetch', fetchMock);

  return fetchMock;
}

export function resetFetchMock() {
  vi.unstubAllGlobals();
}
