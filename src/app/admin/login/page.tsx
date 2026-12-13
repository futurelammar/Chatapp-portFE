'use client';
import { toast } from '@/components/Notify';
import { api } from '@/lib/client';

export default function Login() {
  return (
    <form className="panel mx-auto max-w-sm p-8" onSubmit={async (e) => {
      e.preventDefault();
      try {
        await api('/auth/login', 'POST', Object.fromEntries(new FormData(e.currentTarget)));
        location.href = '/admin';
      } catch (err) { toast((err as Error).message, 'error'); }
    }}>
      <h1 className="mb-6 text-2xl font-bold">Admin login</h1>
      <input className="field" name="email" type="email" placeholder="Email" required />
      <input className="field" name="password" type="password" placeholder="Password" required />
      <button className="btn">Log in</button>
    </form>
  );
}