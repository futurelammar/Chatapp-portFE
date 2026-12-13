'use client';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Chat from '@/components/Chat';
import { toast } from '@/components/Notify';
import { api } from '@/lib/client';
import { formatDate } from '@/lib/date';

type Complaint = {
  ticketId: string; email: string; subject: string; details: string;
  screenshotUrl?: string; status: string; createdAt: string;
};

export default function AdminChat() {
  const { id } = useParams<{ id: string }>();
  const [c, setC] = useState<Complaint | null>(null);

  useEffect(() => {
    api('/complaints/' + id).then(setC).catch((e) => toast(e.message, 'error'));
  }, [id]);

  async function setStatus(status: string) {
    try { setC(await api('/complaints/' + id, 'PATCH', { status })); toast('Status updated'); }
    catch (e) { toast((e as Error).message, 'error'); }
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <section className="panel p-6">
        {!c ? <p>Loading complaint...</p> : (
          <>
            <p className="text-sm opacity-60">{c.ticketId} · {formatDate(c.createdAt)}</p>
            <h1 className="mt-1 text-2xl font-bold">{c.subject}</h1>
            <p className="mt-2">From: <a className="underline" href={`mailto:${c.email}`}>{c.email}</a></p>

            <h2 className="mb-1 mt-5 font-bold text-[var(--primary)]">What happened</h2>
            <p className="whitespace-pre-line break-words">{c.details}</p>

            {c.screenshotUrl && (
              <>
                <h2 className="mb-2 mt-5 font-bold text-[var(--primary)]">Screenshot</h2>
                <a href={c.screenshotUrl} target="_blank" rel="noreferrer">
                  <img src={c.screenshotUrl} alt="Visitor screenshot" className="max-h-72 rounded border border-white/10" />
                </a>
                <a href={c.screenshotUrl} target="_blank" rel="noreferrer" className="mt-2 block break-all text-sm underline">
                  Open full image
                </a>
              </>
            )}

            <label className="mt-5 block">
              Status
              <select className="field mt-1" value={c.status} onChange={(e) => setStatus(e.target.value)}>
                <option value="open">Open</option>
                <option value="in-progress">In progress</option>
                <option value="closed">Closed</option>
              </select>
            </label>
          </>
        )}
      </section>
      <Chat ticketId={id} />
    </div>
  );
}