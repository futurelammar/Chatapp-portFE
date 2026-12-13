import { getSettings } from '@/lib/api';

export default async function About() {
  const { profile } = await getSettings();
  return (
    <section className="panel rise flex flex-col gap-8 p-8 md:flex-row">
      {profile.avatarUrl && <img src={profile.avatarUrl} alt={profile.name} className="size-52 rounded-lg object-cover" />}
      <div>
        <h1 className="text-4xl font-bold">{profile.name}</h1>
        <p className="mt-1 text-[var(--primary)]">{profile.title}</p>
        <p className="mt-5 max-w-2xl whitespace-pre-line opacity-80">{profile.bio}</p>
      </div>
    </section>
  );
}