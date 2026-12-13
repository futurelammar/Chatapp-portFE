'use client';
import { useEffect, useState } from 'react';
import { toast } from '@/components/Notify';
import { api } from '@/lib/client';
import { defaults } from '@/lib/defaults';

type Data = Record<string, Record<string, string>>;
const start: Data = {
  profile: { ...defaults.profile },
  contact: { ...defaults.contact, phone: '', telegram: '', whatsapp: '' },
  theme: { ...defaults.theme },
};

export default function SiteDetails() {
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    api('/settings').then((s) => setData({
      profile: { ...start.profile, ...s?.profile },
      contact: { ...start.contact, ...s?.contact },
      theme: { ...start.theme, ...s?.theme },
    })).catch((e) => toast(e.message, 'error'));
  }, []);

  if (!data) return <p>Loading...</p>;

  const set = (group: string, key: string, value: string) =>
    setData({ ...data, [group]: { ...data[group], [key]: value } });

  async function save() {
    const clean = Object.fromEntries(Object.entries(data!).map(([group, values]) =>
      [group, Object.fromEntries(Object.entries(values).filter(([, v]) => v))]));
    try { await api('/settings', 'PUT', clean); toast('Changes saved'); }
    catch (e) { toast((e as Error).message, 'error'); }
  }

  async function avatar(file?: File) {
    if (!file) return;
    const form = new FormData();
    form.append('image', file);
    try {
      const { url } = await api('/uploads', 'POST', form);
      const profile = { ...data!.profile, avatarUrl: url };
      await api('/settings', 'PUT', { profile });
      setData({ ...data!, profile });
      toast('Photo saved');
    } catch (e) { toast((e as Error).message, 'error'); }
  }

  return (
    <div className="panel p-6">
      {Object.entries(data).map(([group, values]) => (
        <fieldset key={group} className="mb-6">
          <legend className="mb-3 text-xl font-bold capitalize">{group}</legend>
          {Object.entries(values).map(([key, value]) => (
            <label key={key} className="block capitalize">
              {key}
              {key === 'bio' || key === 'console' ? (
                <textarea className="field" rows={5} value={value} onChange={(e) => set(group, key, e.target.value)} />
              ) : (
                <input className={group === 'theme' ? 'mb-3 block h-10 w-24' : 'field'}
                  type={group === 'theme' ? 'color' : 'text'} value={value}
                  onChange={(e) => set(group, key, e.target.value)} />
              )}
            </label>
          ))}
        </fieldset>
      ))}
      <label>Upload photo <input className="field" type="file" accept="image/*" onChange={(e) => avatar(e.target.files?.[0])} /></label>
      <button className="btn" onClick={save}>Save changes</button>
    </div>
  );
}