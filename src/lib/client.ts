export const API = process.env.NEXT_PUBLIC_API_URL!;

export async function api(path: string, method = 'GET', body?: object) {
  const isForm = body instanceof FormData;
  const res = await fetch(API + path, {
    method,
    credentials: 'include',
    cache: 'no-store',
    headers: body && !isForm ? { 'Content-Type': 'application/json' } : undefined,
    body: isForm ? body : body && JSON.stringify(body),
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error([data?.message].flat().join(', ') || 'Request failed');
  return data;
}