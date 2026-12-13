'use client';
import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { toast } from '@/components/Notify';
import { API } from '@/lib/client';

type Msg = { _id: string; sender: string; text: string };

export default function Chat({ ticketId, secret }: { ticketId: string; secret?: string }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState('');
  const socket = useRef<Socket | null>(null);

  useEffect(() => {
    const s = io(new URL(API).origin, {
      withCredentials: true,
      auth: secret ? { ticketId, key: secret } : {},
    });
    socket.current = s;
    s.on('connect', () => s.emit('join', { ticketId }, setMessages));
    s.on('message', (m: Msg) => setMessages((all) => [...all, m]));
    s.on('connect_error', () => toast('Cannot connect to this chat.', 'error'));
    return () => { s.disconnect(); };
  }, [ticketId, secret]);

  useEffect(() => {
    const read = () => {
      if (document.visibilityState === 'visible') socket.current?.emit('read', { ticketId });
    };
    read();
    document.addEventListener('visibilitychange', read);
    return () => document.removeEventListener('visibilitychange', read);
  }, [messages, ticketId]);

  return (
    <div className="panel p-5">
      <p className="mb-3 text-sm opacity-60">Messages delete after 2 days</p>
      <div className="mb-4 h-80 overflow-y-auto">
        {messages.map((m) => (
          <p key={m._id} className="mb-2">
            <b className="text-[var(--primary)]">{m.sender}: </b>{m.text}
          </p>
        ))}
      </div>
      <form className="flex gap-3" onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim()) return;
        socket.current?.emit('message', { ticketId, text });
        setText('');
      }}>
        <input className="field !mb-0" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message" />
        <button className="btn">Send</button>
      </form>
    </div>
  );
}