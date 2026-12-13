import { notFound } from 'next/navigation';
import { getItems } from '@/lib/api';
import { formatDate } from '@/lib/date';

export default async function View({ params }: { params: Promise<{ type: string; id: string }> }) {
  const { type, id } = await params;
  if (type !== 'experience' && type !== 'cases' && type !== 'reviews') notFound();
  const item = (await getItems(type)).find((i) => i._id === id);
  if (!item) notFound();

  return (
    <article className="panel rise mx-auto max-w-3xl p-8">
      <p className="opacity-60">{formatDate(item.date)}</p>
      <h1 className="text-4xl font-bold">{item.title}</h1>
      {item.imageUrl && <img src={item.imageUrl} alt="" className="my-6 rounded" />}
      <p className="mt-4 whitespace-pre-line">{item.details || item.description}</p>
    </article>
  );
}