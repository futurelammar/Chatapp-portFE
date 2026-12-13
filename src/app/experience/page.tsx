import { getItems } from '@/lib/api';

export default async function Experience() {
  const items = await getItems('experience');
  return (
    <>
      <h1 className="mb-8 text-4xl font-bold">Experience</h1>
      {!items.length && <p className="opacity-70">No experience added yet.</p>}
      <ol className="border-l border-[var(--primary)]/40">
        {items.map((e) => (
          <li key={e._id} className="rise relative pb-10 pl-8">
            <span className="absolute -left-1.5 top-2 size-3 rounded-full bg-[var(--primary)]" />
            <h2 className="text-xl font-bold">{e.title}</h2>
            <p className="mt-2 max-w-2xl opacity-75">{e.description}</p>
          </li>
        ))}
      </ol>
    </>
  );
}