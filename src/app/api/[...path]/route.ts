import type { NextRequest } from 'next/server';

const BACKEND = process.env.BACKEND_URL || 'http://localhost:3001';

async function proxy(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  const url = `${BACKEND}/api/${path.join('/')}${req.nextUrl.search}`;
  const headers = new Headers(req.headers);
  headers.delete('host');

  const res = await fetch(url, {
    method: req.method,
    headers,
    body: req.method === 'GET' || req.method === 'HEAD' ? undefined : req.body,
    redirect: 'manual',
    cache: 'no-store',
    duplex: 'half',
  } as RequestInit);

  const out = new Headers(res.headers);
  ['content-encoding', 'content-length', 'transfer-encoding', 'connection'].forEach((h) => out.delete(h));
  return new Response(res.body, { status: res.status, headers: out });
}

export { proxy as GET, proxy as POST, proxy as PATCH, proxy as PUT, proxy as DELETE };