'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = ['about', 'experience', 'certifications', 'cases', 'reviews', 'contact'];

export default function Navbar({ name }: { name: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-[var(--bg)]/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-6 px-5 py-4">
        <Link href="/" className="mr-auto text-lg font-bold text-[var(--primary)]">{name}</Link>
        <button className="md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'} Menu
        </button>
        <div className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 md:flex md:w-auto md:flex-row md:items-center md:gap-6`}>
          {links.map((l) => (
            <Link key={l} href={'/' + l} onClick={() => setOpen(false)}
              className={`capitalize hover:text-[var(--primary)] ${path === '/' + l ? 'text-[var(--primary)]' : ''}`}>
              {l}
            </Link>
          ))}
          <Link href="/complaint" onClick={() => setOpen(false)} className="btn text-center">File a complaint</Link>
        </div>
      </nav>
    </header>
  );
}