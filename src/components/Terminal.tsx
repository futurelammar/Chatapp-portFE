'use client';
import { useEffect, useState } from 'react';

export default function Terminal({ text }: { text: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN((v) => Math.min(v + 1, text.length)), 30);
    return () => clearInterval(id);
  }, [text]);

  return (
    <div className="panel overflow-hidden">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-3 rounded-full bg-red-400" />
        <span className="size-3 rounded-full bg-yellow-400" />
        <span className="size-3 rounded-full bg-green-400" />
        <span className="ml-2 text-sm opacity-60">recovery-console</span>
      </div>
      <pre className="min-h-64 whitespace-pre-wrap break-words p-5 font-mono text-sm leading-7 text-[var(--primary)]">
        {text.slice(0, n)}<span className="cursor">█</span>
      </pre>
    </div>
  );
}