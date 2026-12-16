'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { toast } from '@/components/Notify';
import { api } from '@/lib/client';
import { formatDate } from '@/lib/date';

type C = {
  _id: string; ticketId: string; email: string; subject: string; details: string;
  screenshotUrl?: string; status: string; createdAt: string; unread: number; unopened: boolean;
};

export default function Complaints() {
  const [list, setList] = useState<C[]>([]);

  useEffect(() => {
    const load = () => api('/complaints').then((d) => setList(Array.isArray(d) ? d : []))
      .catch((e) => toast(e.message, 'error'));
    load();
    const id = setInterval(load, 10000);
    return () => clearInterval(id);
  }, []);

  if (!list.length) return <p>No complaints yet.</p>;

  return (
    <>
      {list.map((c) => {
        const alert = c.unread > 0 || c.unopened;
        return (
          <article key={c._id} className={`panel mb-4 p-5 ${alert ? '!border-[var(--accent)]' : ''}`}>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-lg font-bold">{c.subject}</h2>
              {c.unopened && <span className="rounded bg-[var(--accent)] px-2 text-sm font-bold text-black">New</span>}
              {c.unread > 0 && (
                <span className="rounded-full bg-[var(--accent)] px-2 text-sm font-bold text-black">{c.unread} unread</span>
              )}
            </div>
            <p className="text-sm opacity-60">{c.ticketId} · {c.email} · {c.status} · {formatDate(c.createdAt)}</p>
            <p className="my-3 line-clamp-2 whitespace-pre-line">{c.details}</p>
            <Link href={'/admin/complaints/' + c.ticketId} className="underline">Open chat</Link>
          </article>
        );
      })}
    </>
  );
}