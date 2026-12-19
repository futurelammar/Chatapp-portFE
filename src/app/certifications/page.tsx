import Items from '@/components/Items';
import { getItems } from '@/lib/api';

export default async function Certifications() {
  return (
    <>
      <h1 className="mb-8 text-4xl font-bold">Certifications</h1>
      <Items items={await getItems('certifications')} empty="No certifications added yet." />
    </>
  );
}