'use client';
import { ReactNode, useEffect, useRef, useState } from 'react';

export default function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), { threshold: 0.1 });
    watch.observe(ref.current!);
    return () => watch.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${show ? 'show' : ''}`}>{children}</div>;
}