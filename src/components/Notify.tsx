'use client';
import { useEffect, useState } from 'react';

type Kind = 'success' | 'error';
type Toast = { id: number; text: string; kind: Kind };
type Ask = { text: string; done: (ok: boolean) => void };

const bus = new EventTarget();
export const toast = (text: string, kind: Kind = 'success') =>
  bus.dispatchEvent(new CustomEvent('toast', { detail: { text, kind } }));
export const ask = (text: string) =>
  new Promise<boolean>((done) => bus.dispatchEvent(new CustomEvent('ask', { detail: { text, done } })));

export default function Notify() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [question, setQuestion] = useState<Ask | null>(null);

  useEffect(() => {
    const onToast = (e: Event) => {
      const t = { id: Date.now() + Math.random(), ...(e as CustomEvent).detail } as Toast;
      setToasts((all) => [...all, t]);
      setTimeout(() => setToasts((all) => all.filter((x) => x.id !== t.id)), 4500);
    };
    const onAsk = (e: Event) => setQuestion((e as CustomEvent).detail);
    bus.addEventListener('toast', onToast);
    bus.addEventListener('ask', onAsk);
    return () => { bus.removeEventListener('toast', onToast); bus.removeEventListener('ask', onAsk); };
  }, []);

  const answer = (ok: boolean) => { question?.done(ok); setQuestion(null); };

  return (
    <>
      <div className="fixed right-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
        {toasts.map((t) => (
          <div key={t.id} role={t.kind === 'error' ? 'alert' : 'status'}
            className={`panel rise border-l-4 p-4 ${t.kind === 'error' ? 'border-l-red-400' : 'border-l-[var(--primary)]'}`}>
            {t.text}
          </div>
        ))}
      </div>

      {question && (
        <div className="fixed inset-0 z-50 bg-black/60" onKeyDown={(e) => e.key === 'Escape' && answer(false)}>
          <div role="dialog" aria-modal="true" className="panel rise fixed right-4 top-4 w-[calc(100%-2rem)] max-w-sm p-6">
            <p className="mb-5 text-lg">{question.text}</p>
            <div className="flex gap-3">
              <button className="btn" onClick={() => answer(true)}>Yes, continue</button>
              <button autoFocus className="panel px-5 py-2" onClick={() => answer(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}