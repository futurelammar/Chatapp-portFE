import Items from '@/components/Items';
import { getItems } from '@/lib/api';

export default async function Cases() {
  return (
    <>
      <h1 className="mb-8 text-4xl font-bold">Solved cases</h1>
      <Items items={await getItems('cases')} empty="No cases published yet." />
    </>
  );
}