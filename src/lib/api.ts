import { defaults } from './defaults';

export type Item = {
  _id: string;
  title: string;
  description?: string;
  rating?: number;
  imageUrl?: string;
  type: 'experience' | 'case' | 'review' | 'certification';
  link?: string;
  fileUrl?: string;
  date?: string;
  details?: string;
  approved?: boolean;
};

async function get<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + path, { cache: 'no-store' });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export async function getSettings() {
  const data = await get<Partial<typeof defaults>>('/settings');
  return {
    profile: { ...defaults.profile, ...data?.profile },
    contact: { ...defaults.contact, ...data?.contact },
    theme: { ...defaults.theme, ...data?.theme },
  };
}

export const getItems = async (type: 'experience' | 'cases' | 'reviews' | 'certifications') =>
  (await get<Item[]>('/' + type)) ?? [];