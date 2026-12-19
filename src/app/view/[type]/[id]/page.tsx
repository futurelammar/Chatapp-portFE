import { notFound } from 'next/navigation';
import { getItems } from '@/lib/api';
import { formatDate } from '@/lib/date';

const types = ['experience', 'cases', 'reviews', 'certifications'] as const;

export default async function View({ params }: { params: Promise<{ type: string; id: string }> }) {
  const { type, id } = await params;
  if (!types.includes(type as (typeof types)[number])) notFound();
  const item = (await getItems(type as (typeof types)[number])).find((i) => i._id === id);
  if (!item) notFound();

  return (
    <article className="panel rise mx-auto max-w-3xl p-8">
      <p className="opacity-60">{formatDate(item.date)}</p>
      <h1 className="text-4xl font-bold">{item.title}</h1>
      {item.imageUrl && <img src={item.imageUrl} alt="" className="my-6 rounded" />}
      <p className="mt-4 whitespace-pre-line">{item.details || item.description}</p>
      {(item.link || item.fileUrl) && (
        <div className="mt-6 flex flex-wrap gap-4">
          {item.link && <a href={item.link} target="_blank" rel="noreferrer" className="btn">Verify credential</a>}
          {item.fileUrl && <a href={item.fileUrl} target="_blank" rel="noreferrer" className="panel px-6 py-3">View document (PDF)</a>}
        </div>
      )}
    </article>
  );
}