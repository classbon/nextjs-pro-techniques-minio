import { Suspense } from "react";
import Products from "./_components/product/products";

type Props = {
  searchParams: { [key: string]: string };
};

export const revalidate = 0;

export default async function Home({ searchParams }: Props) {
  const getSearchParams = await searchParams;
  const category = getSearchParams?.category || '';
  const type = getSearchParams?.type || '';
  const colorId = getSearchParams?.colorId || '';
  console.log(category);
  return (
    <Suspense  key={JSON.stringify(getSearchParams)} fallback={<p className="text-secondary mx-auto my-auto">در حال دریافت اطلاعات...</p>}>
      <Products category={category} type={type} colorId={colorId}/>
    </Suspense>
  );
}
