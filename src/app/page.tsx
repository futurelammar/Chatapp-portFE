import Link from 'next/link';
import { ReactNode } from 'react';
import Items from '@/components/Items';
import Reveal from '@/components/Reveal';
import Terminal from '@/components/Terminal';
import { getItems, getSettings } from '@/lib/api';
import { formatDate } from '@/lib/date';

function Section({ title, href, children }: { title: string; href: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="py-14 md:py-20">
        <h2 className="mb-8 text-3xl font-bold md:text-4xl">{title}</h2>
        {children}
        <div className="mt-8 text-center">
          <Link href={href} className="panel inline-block px-6 py-3">View more →</Link>
        </div>
      </section>
    </Reveal>
  );
}

export default async function Home() {
  const [{ profile }, experience, cases, reviews] = await Promise.all([
    getSettings(), getItems('experience'), getItems('cases'), getItems('reviews'),
  ]);

  return (
    <>
      <section className="grid items-center gap-10 py-8 lg:min-h-[75vh] lg:grid-cols-2">
        <div className="rise min-w-0">
          <h1 className="headline text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{profile.title}</h1>
          <p className="mt-6 max-w-lg text-lg opacity-80">{profile.bio}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/complaint" className="btn">File a complaint</Link>
            <a href="#about" className="panel px-6 py-3">Learn more</a>
          </div>
        </div>
        <div className="min-w-0"><Terminal text={profile.console} /></div>
      </section>

      <div id="about">
        <Section title="About me" href="/about">
          <div className="panel flex flex-col items-center gap-8 p-6 text-center md:flex-row md:p-10 md:text-left">
            {profile.avatarUrl && (
              <img src={profile.avatarUrl} alt={profile.name}
                className="size-48 shrink-0 rounded-full border-2 border-[var(--primary)] object-cover" />
            )}
            <div>
              <h3 className="text-2xl font-bold">{profile.name}</h3>
              <p className="mt-3 line-clamp-5 whitespace-pre-line opacity-80">{profile.bio}</p>
            </div>
          </div>
        </Section>
      </div>

      {experience.length > 0 && (
        <Section title="Experience" href="/experience">
          <ol className="space-y-4 border-l border-[var(--primary)]/40 pl-6">
            {experience.slice(0, 3).map((e) => (
              <li key={e._id}>
                <Link href={`/view/experience/${e._id}`}>
                  <article className="panel p-5">
                    <p className="text-sm text-[var(--accent)]">{formatDate(e.date)}</p>
                    <h3 className="text-xl font-bold">{e.title}</h3>
                    <p className="opacity-75">{e.description}</p>
                  </article>
                </Link>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {cases.length > 0 && (
        <Section title="Successful recoveries" href="/cases">
          <Items items={cases.slice(0, 3)} empty="" />
        </Section>
      )}

      {reviews.length > 0 && (
        <Section title="Client reviews" href="/reviews">
          <Items items={reviews.slice(0, 3)} empty="" />
        </Section>
      )}

      <Reveal>
        <section className="panel my-14 p-8 text-center md:p-14">
          <h2 className="text-3xl font-bold">Locked out of your own account?</h2>
          <p className="mt-3 opacity-75">Tell me what happened. Never send passwords or seed phrases.</p>
          <Link href="/complaint" className="btn mt-6">Start your case</Link>
        </section>
      </Reveal>
    </>
  );
}