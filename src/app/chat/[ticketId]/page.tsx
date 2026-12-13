
'use client';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Chat from '@/components/Chat';

export default function VisitorChat() {
  const { ticketId } = useParams<{ ticketId: string }>();
  const [key, setKey] = useState('');
  useEffect(() => setKey(location.hash.slice(1)), []);
  return key ? <Chat ticketId={ticketId} secret={key} /> : <p>Open the full private link you were given.</p>;
}