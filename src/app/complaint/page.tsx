'use client';
import { FormEvent, useState } from 'react';
import { toast } from '@/components/Notify';
import { api } from '@/lib/client';

export default function Complaint() {
  const [link, setLink] = useState('');
  const [emailed, setEmailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (!(form.get('screenshot') as File).size) form.delete('screenshot');
    setBusy(true);
    try {
      const { ticketId, key, emailed } = await api('/complaints', 'POST', form);
      setEmailed(emailed);
      setLink(`${location.origin}/chat/${ticketId}#${key}`);
    } catch (err) {
      toast((err as Error).message, 'error');
    }
    setBusy(false);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      toast('Link copied');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast('Could not copy. Select the link and copy it manually.', 'error');
    }
  }

  if (link) return (
    <div className="panel mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-bold">Complaint sent</h1>
      <p className="my-4">
        {emailed
          ? 'We emailed your private chat link. Check your inbox and spam folder.'
          : 'We could not email your link, so save it below.'}
      </p>
      <p className="mb-2 text-sm opacity-70">Keep this link private. It is the only way back to your chat.</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input readOnly value={link} onFocus={(e) => e.target.select()} aria-label="Private chat link"
          className="field !mb-0 min-w-0 flex-1" />
        <button type="button" onClick={copy} className="btn shrink-0">{copied ? 'Copied ✓' : 'Copy link'}</button>
      </div>
      <a href={link} className="mt-5 inline-block underline">Open my chat</a>
    </div>
  );

  return (
    <form onSubmit={submit} className="panel mx-auto max-w-xl p-8">
      <h1 className="mb-6 text-3xl font-bold">File a complaint</h1>
      <input className="field" name="email" type="email" placeholder="Your email" required />
      <input className="field" name="subject" placeholder="Subject" minLength={3} maxLength={120} required />
      <textarea className="field" name="details" rows={6} placeholder="What happened?" minLength={10} maxLength={3000} required />
      <input className="field" name="screenshot" type="file" accept="image/png,image/jpeg,image/webp" />
      <button className="btn" disabled={busy}>{busy ? 'Sending...' : 'Send complaint'}</button>
    </form>
  );
}