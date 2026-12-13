'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { api } from '@/lib/client';

type Unread = { ticketId: string; subject: string; count: number };

export default function Bell() {
  const [list, setList] = useState<Unread[]>([]);
  const path = usePathname();

  useEffect(() => {
        const load = () => api('/complaints/unread').then((d) => setList(Array.isArray(d) ? d : [])).catch(() => {});
    load();
    const id = setInterval(load, 10000);
    return () => clearInterval(id);
  }, [path]);

  const total = list.reduce((sum, c) => sum + c.count, 0);

  return (
    <details className="relative">
      <summary className="flex cursor-pointer list-none items-center gap-1" aria-label={`${total} unread`}>
        <span className="text-xl">🔔</span>
        {total > 0 && (
          <span className="rounded-full bg-[var(--accent)] px-2 text-sm font-bold text-black">{total}</span>
        )}
      </summary>
      <div className="panel absolute right-0 z-20 mt-3 w-72 p-3">
        {!list.length && <p className="p-2 opacity-70">Nothing new</p>}
        {list.map((c) => (
          <Link key={c.ticketId} href={'/admin/complaints/' + c.ticketId}
            className="flex items-center justify-between gap-3 rounded p-2 hover:bg-white/5">
            <span className="truncate">{c.subject}</span>
            <span className="rounded-full bg-[var(--accent)] px-2 text-sm font-bold text-black">{c.count}</span>
          </Link>
        ))}
      </div>
    </details>
  );
}