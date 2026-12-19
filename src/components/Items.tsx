import Link from 'next/link';
import type { Item } from '@/lib/api';
import { formatDate } from '@/lib/date';

const paths = { experience: 'experience', case: 'cases', review: 'reviews', certification: 'certifications' };
export default function Items({ items, empty }: { items: Item[]; empty: string }) {
  if (!items.length) return <p className="opacity-70">{empty}</p>;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <Link key={i._id} href={`/view/${paths[i.type]}/${i._id}`}>
          <article className="panel rise h-full p-6">
            {i.imageUrl && <img src={i.imageUrl} alt="" className="mb-4 rounded" />}
            <p className="text-sm opacity-60">{formatDate(i.date)}</p>
            <h3 className="text-xl font-bold">{i.title}</h3>
            <p className="mt-2 opacity-75">{i.description}</p>
            {i.rating && <p className="mt-3 text-[var(--accent)]">{'★'.repeat(i.rating)}</p>}
          </article>
        </Link>
      ))}
    </div>
  );
}