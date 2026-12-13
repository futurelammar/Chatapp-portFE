'use client';
import { FormEvent, useState } from 'react';
import { toast } from '@/components/Notify';
import { api } from '@/lib/client';

export default function ReviewForm() {
  const [rating, setRating] = useState(5);
  const [done, setDone] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    try {
      await api('/reviews/submit', 'POST', { name: form.get('name'), text: form.get('text'), rating });
      setDone(true);
    } catch (err) { toast((err as Error).message, 'error'); }
  }

  if (done) return <div className="panel mt-12 p-8 text-center">Thank you! Your review will appear once it is approved.</div>;

  return (
    <form onSubmit={submit} className="panel mx-auto mt-14 max-w-xl p-8">
      <h2 className="mb-5 text-2xl font-bold">Leave a review</h2>
      <div className="mb-4 flex gap-1 text-3xl" role="radiogroup" aria-label="Rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" aria-label={`${n} stars`} onClick={() => setRating(n)}
            className={n <= rating ? 'text-[var(--accent)]' : 'opacity-30'}>★</button>
        ))}
      </div>
      <input className="field" name="name" placeholder="Your name" minLength={2} maxLength={60} required />
      <textarea className="field" name="text" rows={4} placeholder="Your experience" minLength={10} maxLength={1000} required />
      <button className="btn">Submit review</button>
    </form>
  );
}