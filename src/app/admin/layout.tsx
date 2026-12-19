'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ReactNode, useEffect, useState } from 'react';
import Bell from '@/components/Bell';
import { api } from '@/lib/client';

const pages = ['complaints', 'profile', 'experience', 'certifications', 'cases', 'reviews', 'password'];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [ok, setOk] = useState(false);
  const isLogin = path === '/admin/login';

  useEffect(() => {
    if (!isLogin) api('/auth/me').then(() => setOk(true)).catch(() => router.replace('/admin/login'));
  }, [isLogin, router]);

  if (isLogin) return children;
  if (!ok) return <p>Checking login...</p>;

  return (
    <>
      <nav className="panel mb-8 flex flex-wrap items-center gap-5 p-4">
        {pages.map((p) => (
          <Link key={p} href={'/admin/' + p} className="capitalize">{p === 'profile' ? 'Site details' : p}</Link>
        ))}
        <span className="ml-auto"><Bell /></span>
        <button onClick={async () => { await api('/auth/logout', 'POST'); location.href = '/admin/login'; }}>
          Log out
        </button>
      </nav>
      {children}
    </>
  );
}