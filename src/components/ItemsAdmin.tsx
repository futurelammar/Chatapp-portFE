'use client';
import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/client';
import { formatDate } from '@/lib/date';
import { ask, toast } from '@/components/Notify';
import type { Item } from '@/lib/api';

const blank = { _id: '', title: '', date: '', description: '', details: '', imageUrl: '', link: '', fileUrl: '', rating: 5 };

export default function ItemsAdmin({ type, rated = true, documents = false }: { type: string; rated?: boolean; documents?: boolean }) {
  const [items, setItems] = useState<Item[]>([]);
  const [form, setForm] = useState(blank);
  const listPath = type === 'reviews' ? '/reviews/all' : '/' + type;
  const load = useCallback(() => api(listPath).then(setItems).catch((e) => toast(e.message, 'error')), [listPath]);
  useEffect(() => { load(); }, [load]);
  const set = (key: string, value: string | number) => setForm((f) => ({ ...f, [key]: value }));

  async function run(task: () => Promise<unknown>, done: string) {
    try { await task(); toast(done); await load(); }
    catch (e) { toast((e as Error).message, 'error'); }
  }

  const save = () => run(async () => {
    const { _id, title, date, description, details, imageUrl, link, fileUrl, rating } = form;
    await api(`/${type}${_id ? '/' + _id : ''}`, _id ? 'PATCH' : 'POST', {
      title, date: date || undefined, description, details, imageUrl,
      ...(rated && { rating }),
      ...(documents && { link: link || undefined, fileUrl: fileUrl || undefined }),
    });
    setForm(blank);
  }, 'Saved');

  async function upload(file: File | undefined, path: string, field: string, field2 = 'image') {
    if (!file) return;
    const body = new FormData();
    body.append(field2, file);
    await run(async () => set(field, (await api(path, 'POST', body)).url), 'Uploaded');
  }

  async function remove(i: Item) {
    const word = i.approved === false ? 'Reject' : 'Delete';
    if (await ask(`${word} "${i.title}"? This cannot be undone.`)) run(() => api(`/${type}/${i._id}`, 'DELETE'), 'Removed');
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <form className="panel p-6" onSubmit={(e) => { e.preventDefault(); save(); }}>
        <h2 className="mb-4 text-2xl font-bold capitalize">{form._id ? 'Edit' : 'Add to'} {type}</h2>
        <label>{documents ? 'Certification name' : 'Title'}<input className="field" required value={form.title} onChange={(e) => set('title', e.target.value)} /></label>
        <label>{documents ? 'Date earned' : 'Date'}<input className="field" type="date" value={form.date} onChange={(e) => set('date', e.target.value)} /></label>
        <label>{documents ? 'Issuer (for example the organization)' : 'Short summary'}<textarea className="field" rows={2} value={form.description} onChange={(e) => set('description', e.target.value)} /></label>
        <label>Full details<textarea className="field" rows={6} value={form.details} onChange={(e) => set('details', e.target.value)} /></label>
        {rated && <label>Rating (1 to 5)<input className="field" type="number" min={1} max={5} value={form.rating} onChange={(e) => set('rating', Number(e.target.value))} /></label>}
        {documents && (
          <>
            <label>Credential verification link<input className="field" type="url" placeholder="https://" value={form.link} onChange={(e) => set('link', e.target.value)} /></label>
            <label>Certificate document (PDF){form.fileUrl && <span className="ml-2 text-[var(--primary)]">uploaded ✓</span>}
              <input className="field" type="file" accept="application/pdf" onChange={(e) => upload(e.target.files?.[0], '/uploads/document', 'fileUrl', 'file')} />
            </label>
          </>
        )}
        <label>{documents ? 'Badge or certificate image' : 'Image'}{form.imageUrl && <span className="ml-2 text-[var(--primary)]">uploaded ✓</span>}
          <input className="field" type="file" accept="image/*" onChange={(e) => upload(e.target.files?.[0], '/uploads', 'imageUrl')} />
        </label>
        <button className="btn">{form._id ? 'Save changes' : 'Add'}</button>
        <button type="button" className="ml-4" onClick={() => setForm(blank)}>Clear</button>
      </form>
      <div>
        {items.map((i) => (
          <div key={i._id} className="panel mb-3 flex flex-wrap items-center gap-4 p-4">
            <div className="mr-auto">
              <b>{i.title}</b>
              {i.approved === false && <span className="ml-2 rounded bg-[var(--accent)] px-2 text-sm text-black">Pending</span>}
              <p className="text-sm opacity-60">{formatDate(i.date)} {i.description?.slice(0, 60)}</p>
            </div>
            {i.approved === false && (
              <button onClick={() => run(() => api(`/${type}/${i._id}/approve`, 'PATCH'), 'Approved')}>Approve</button>
            )}
            <button onClick={() => setForm({ ...blank, ...i, date: i.date?.slice(0, 10) ?? '' })}>Edit</button>
            <button onClick={() => remove(i)}>{i.approved === false ? 'Reject' : 'Delete'}</button>
          </div>
        ))}
      </div>
    </div>
  );
}