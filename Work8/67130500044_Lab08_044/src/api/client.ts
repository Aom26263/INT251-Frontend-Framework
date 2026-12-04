export const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  if(!res.ok) {
    throw new Error(`${options.method ?? 'GET'} ${path} failed : ` + res.status);
  }
  return (await res.json()) as T;
}
