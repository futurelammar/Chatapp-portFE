import type { CSSProperties, ReactNode } from 'react';
import { Chakra_Petch, IBM_Plex_Sans } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Network from '@/components/Network';
import Notify from '@/components/Notify';
import { getSettings } from '@/lib/api';
import './globals.css';

const display = Chakra_Petch({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-display' });
const body = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-body' });

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { profile, theme } = await getSettings();
  const vars = {
    '--bg': theme.background, '--panel': theme.panel, '--text': theme.text,
    '--primary': theme.primary, '--accent': theme.accent,
  } as CSSProperties;

  return (
    <html lang="en" style={vars} className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Network />
        <Notify />
        <Navbar name={profile.name} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12">{children}</main>
        <footer className="border-t border-white/10 py-8 text-center text-sm opacity-60">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </body>
    </html>
  );
}