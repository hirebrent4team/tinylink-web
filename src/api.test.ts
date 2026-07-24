import { describe, expect, it, vi, beforeEach } from 'vitest';
import { createLink, getLink, ApiError } from './api';

const BASE = 'http://127.0.0.1:3000';

function mockFetch(status: number, body: unknown) {
  return vi.fn().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    statusText: 'error',
    json: async () => body,
  });
}

beforeEach(() => {
  vi.restoreAllMocks();
});

describe('createLink', () => {
  it('sends the api key header and returns the parsed body', async () => {
    const fetchMock = mockFetch(201, { code: 'abc123', url: 'https://example.com' });
    vi.stubGlobal('fetch', fetchMock);

    const result = await createLink(BASE, 'secret-key', 'https://example.com');

    expect(result.code).toBe('abc123');
    const [, options] = fetchMock.mock.calls[0];
    expect(options.headers['x-api-key']).toBe('secret-key');
  });

  it('throws ApiError with the server message on failure', async () => {
    vi.stubGlobal('fetch', mockFetch(400, { error: 'url must use http or https' }));

    await expect(createLink(BASE, 'k', 'javascript:alert(1)')).rejects.toMatchObject({
      status: 400,
      message: 'url must use http or https',
    });
  });
});

describe('getLink', () => {
  it('url-encodes the code in the path', async () => {
    const fetchMock = mockFetch(200, { code: 'a b', url: 'https://example.com' });
    vi.stubGlobal('fetch', fetchMock);

    await getLink(BASE, 'k', 'a b');

    const [url] = fetchMock.mock.calls[0];
    expect(url).toBe(`${BASE}/api/links/a%20b`);
  });

  it('is an instance of ApiError on a non-ok response', async () => {
    vi.stubGlobal('fetch', mockFetch(404, { error: 'link not found' }));
    await expect(getLink(BASE, 'k', 'missing')).rejects.toBeInstanceOf(ApiError);
  });
});
