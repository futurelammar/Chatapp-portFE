export const API = '/api';
export const SOCKET_URL = new URL(process.env.NEXT_PUBLIC_API_URL!).origin;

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
  let data: any = null;
  try { data = text ? JSON.parse(text) : null; } catch {}
  if (!res.ok) throw new Error([data?.message].flat().join(', ') || `Request failed (${res.status}). Is the backend running?`);
  return data;
}