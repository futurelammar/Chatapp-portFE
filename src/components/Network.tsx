'use client';
import { useEffect, useRef } from 'react';

export default function Network() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dots = Array.from({ length: innerWidth < 640 ? 28 : 60 }, () => ({
      x: Math.random(), y: Math.random(),
      dx: (Math.random() - 0.5) / 900, dy: (Math.random() - 0.5) / 900,
      r: 2.5 + Math.random() * 3.5,
    }));
    let frame = 0;

    const draw = () => {
      if (canvas.width !== innerWidth || canvas.height !== innerHeight) {
        canvas.width = innerWidth;
        canvas.height = innerHeight;
      }
      const w = canvas.width;
      const h = canvas.height;
      const reach = Math.min(220, w / 2.5);
      const color = getComputedStyle(document.documentElement).getPropertyValue('--accent');
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ctx.strokeStyle = ctx.shadowColor = color;
      ctx.lineWidth = 1.5;

      dots.forEach((a, i) => {
        a.x = (a.x + a.dx + 1) % 1;
        a.y = (a.y + a.dy + 1) % 1;

        ctx.shadowBlur = 0;
        dots.slice(i + 1).forEach((b) => {
          const d = Math.hypot((a.x - b.x) * w, (a.y - b.y) * h);
          if (d > reach) return;
          ctx.globalAlpha = (1 - d / reach) * 0.4;
          ctx.beginPath();
          ctx.moveTo(a.x * w, a.y * h);
          ctx.lineTo(b.x * w, b.y * h);
          ctx.stroke();
        });

        ctx.globalAlpha = 0.75;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(a.x * w, a.y * h, a.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!still) frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />;
}