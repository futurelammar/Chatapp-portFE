import Items from '@/components/Items';
import ReviewForm from '@/components/ReviewForm';
import { getItems } from '@/lib/api';

export default async function Reviews() {
  return (
    <>
      <h1 className="mb-8 text-4xl font-bold">Client reviews</h1>
      <Items items={await getItems('reviews')} empty="No reviews published yet." />
      <ReviewForm />
    </>
  );
}