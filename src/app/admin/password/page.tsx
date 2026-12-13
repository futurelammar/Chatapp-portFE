'use client';
import { toast } from '@/components/Notify';
import { api } from '@/lib/client';

export default function Password() {
  return (
    <form className="panel mx-auto max-w-sm p-8" onSubmit={async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      try {
        await api('/auth/password', 'PATCH', Object.fromEntries(new FormData(form)));
        form.reset();
        toast('Password changed');
      } catch (err) { toast((err as Error).message, 'error'); }
    }}>
      <h1 className="mb-6 text-2xl font-bold">Change password</h1>
      <input className="field" name="current" type="password" placeholder="Current password" required />
      <input className="field" name="next" type="password" placeholder="New password (8+ characters)" minLength={8} required />
      <button className="btn">Update</button>
    </form>
  );
}