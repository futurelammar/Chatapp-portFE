'use client';
import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { toast } from '@/components/Notify';
import { API } from '@/lib/client';
import { api, SOCKET_URL } from '@/lib/client';


type Msg = { _id: string; sender: string; text: string; readAt?: string };

export default function Chat({ ticketId, secret }: { ticketId: string; secret?: string }) {
  const me = secret ? 'visitor' : 'admin';
  const [messages, setMessages] = useState<Msg[]>([]);
  const [fresh, setFresh] = useState<string[]>([]);
  const [text, setText] = useState('');
  const socket = useRef<Socket | null>(null);
  const title = useRef('');
  const end = useRef<HTMLDivElement>(null);

    useEffect(() => {
    title.current = document.title;
    let s: Socket | undefined;
    let cancelled = false;

    (async () => {
      const auth = secret ? { ticketId, key: secret } : { token: (await api('/auth/socket-token')).token };
      if (cancelled) return;
      s = io(SOCKET_URL, { auth });
      socket.current = s;

      s.on('connect', () => s!.emit('join', { ticketId }, (history: Msg[]) => {
        setMessages(history);
        setFresh(history.filter((m) => m.sender !== me && !m.readAt).map((m) => m._id));
      }));
      s.on('message', (m: Msg) => {
        setMessages((all) => [...all, m]);
        if (m.sender !== me && document.visibilityState === 'hidden') {
          setFresh((f) => [...f, m._id]);
          document.title = '(new) New message';
        }
      });
      s.on('seen', ({ by }: { by: string }) =>
        setMessages((all) => all.map((m) => (m.sender !== by && !m.readAt ? { ...m, readAt: new Date().toISOString() } : m))));
      s.on('connect_error', () => toast('Cannot connect to this chat.', 'error'));
    })().catch(() => toast('Cannot connect to this chat.', 'error'));

    return () => { cancelled = true; s?.disconnect(); document.title = title.current; };
  }, [ticketId, secret, me]);

  useEffect(() => {
    const read = () => {
      if (document.visibilityState !== 'visible') return;
      document.title = title.current;
      socket.current?.emit('read', { ticketId });
    };
    read();
    document.addEventListener('visibilitychange', read);
    return () => document.removeEventListener('visibilitychange', read);
  }, [messages, ticketId]);

  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }); }, [messages]);

  return (
    <div className="panel p-5">
      <p className="mb-3 text-sm opacity-60">Messages delete after 2 days. Never share passwords or seed phrases.</p>
      <div className="mb-4 h-80 overflow-y-auto">
        {messages.map((m) => (
          <div key={m._id} className={`mb-3 ${m.sender === me ? 'text-right' : ''}`}>
            <p>
              {fresh.includes(m._id) && (
                <span className="mr-2 rounded bg-[var(--accent)] px-2 text-xs font-bold text-black">New</span>
              )}
              <b className="text-[var(--primary)]">{m.sender === me ? 'You' : m.sender}: </b>{m.text}
            </p>
            {m.sender === me && (
              <span className={`text-xs ${m.readAt ? 'text-[var(--primary)]' : 'opacity-50'}`}>
                {m.readAt ? '✓✓ Seen' : '✓ Sent'}
              </span>
            )}
          </div>
        ))}
        <div ref={end} />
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