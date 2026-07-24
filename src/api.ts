export interface LinkRecord {
  code: string;
  url: string;
  shortUrl?: string;
  clickCount?: number;
  createdAt?: number;
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(
  baseUrl: string,
  path: string,
  options: RequestInit & { apiKey?: string } = {}
): Promise<T> {
  const { apiKey, headers, ...rest } = options;
  const res = await fetch(`${baseUrl}${path}`, {
    ...rest,
    credentials: 'omit', // header auth only, no cookies
    headers: {
      'content-type': 'application/json',
      ...(apiKey ? { 'x-api-key': apiKey } : {}),
      ...headers,
    },
  });

  if (!res.ok) {
    let message = res.statusText;
    try {
      const body = await res.json();
      if (typeof body?.error === 'string') message = body.error;
    } catch {
      // body wasn't JSON, keep the status text
    }
    throw new ApiError(res.status, message);
  }

  if (res.status === 204) return undefined as T; // delete has no body
  return res.json();
}

export function createLink(baseUrl: string, apiKey: string, url: string) {
  return request<LinkRecord>(baseUrl, '/api/links', {
    method: 'POST',
    apiKey,
    body: JSON.stringify({ url }),
  });
}

export function getLink(baseUrl: string, apiKey: string, code: string) {
  return request<LinkRecord>(baseUrl, `/api/links/${encodeURIComponent(code)}`, {
    apiKey,
  });
}

export function deleteLink(baseUrl: string, apiKey: string, code: string) {
  return request<void>(baseUrl, `/api/links/${encodeURIComponent(code)}`, {
    method: 'DELETE',
    apiKey,
  });
}
