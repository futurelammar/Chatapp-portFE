
'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/client';

type C = { _id: string; ticketId: string; email: string; subject: string; details: string; screenshotUrl?: string; status: string };

export default function Complaints() {
  const [list, setList] = useState<C[]>([]);
  useEffect(() => { api('/complaints').then(setList); }, []);
  return (
    <>
      {!list.length && <p>No complaints yet.</p>}
      {list.map((c) => (
        <article key={c._id} className="panel mb-4 p-5">
          <h2 className="text-lg font-bold">{c.subject}</h2>
          <p className="text-sm opacity-60">{c.ticketId}, {c.email}, {c.status}</p>
          <p className="my-3 whitespace-pre-line">{c.details}</p>
          {c.screenshotUrl && <a href={c.screenshotUrl} target="_blank" className="mr-5 underline">Screenshot</a>}
          <Link href={'/admin/complaints/' + c.ticketId} className="underline">Open chat</Link>
        </article>
      ))}
    </>
  );
}