import Link from 'next/link';
import { getSettings } from '@/lib/api';

export default async function Contact() {
  const { contact } = await getSettings();
  return (
    <>
      <h1 className="mb-8 text-4xl font-bold">Contact</h1>
      <dl className="panel max-w-xl p-8">
        {Object.entries(contact).map(([label, value]) => (
          <div key={label} className="mb-4">
            <dt className="capitalize opacity-60">{label}</dt>
            <dd className="text-lg">{String(value)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6">Need help with a locked account? <Link href="/complaint" className="underline">File a complaint</Link>.</p>
    </>
  );
}