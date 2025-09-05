export const revalidate = 60; // Revalidate every 60 seconds

import Title from "@/components/ui/title/Title";
import { redirect, useSearchParams } from "next/navigation";
import { ProductGrid } from "../../products/product-grid/ProductGrid";
import { getPagiatedProductsWithImages } from "@/actions/products/products-pagination";
import { Gender } from "@/generated/prisma";
import { Pagination } from "@/components/ui/pagination/Pagination";


interface Props {
  params: Promise<{
    gender: string;
  }>,
  searchParams: Promise<{
    page?: string
  }>
}

export default async function ({params, searchParams}: Props) {
  const { gender } = await params;

  const resolvedSearchParams = await searchParams;
  const page = resolvedSearchParams.page ? parseInt(resolvedSearchParams.page) : 1;
    const { products, currentPage, totalPages } =
      await getPagiatedProductsWithImages({ page, gender: gender as Gender});
  
    if (products.length === 0) {
      redirect(`/gender/${gender}`);
    }

  const labels: Record<string, string> = {
    'men' : 'Hombres',
    'women' : 'Mujeres',
    'kid' : 'Niños',
    'unisex' : 'para todos'
  }

  // if(id === 'kids'){
  //   notFound();
  // }

  return (
    <>
    <Title 
      title={`Artículos de ${(labels as any)[gender]}`}
      subtitle="Todos los productos"
      className="mb-2"
    />
    <ProductGrid products={products}/>
    <Pagination totalPages={totalPages}/>
    </>
  );
}