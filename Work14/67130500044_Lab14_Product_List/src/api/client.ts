export const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

// Error that remembers the HTTP status (e.g. 404) so loaders can react to it
export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

// Small wrapper around fetch(): builds the URL, sends/receives JSON,
// and throws when the HTTP status is not 2xx (fetch does NOT do this for you)
export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });

  if (!res.ok) {
    throw new HttpError(res.status, `${options.method ?? 'GET'} ${path} failed: ${res.status}`);
  }

  return (await res.json()) as T;
}
