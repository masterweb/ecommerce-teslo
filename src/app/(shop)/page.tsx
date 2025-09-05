export const revalidate = 60; // Revalidate every 60 seconds

import Title from "@/components/ui/title/Title";
import { ProductGrid } from "./products/product-grid/ProductGrid";
import { getPagiatedProductsWithImages } from "@/actions/products/products-pagination";
import { redirect } from "next/navigation";
import { Pagination } from "@/components/ui/pagination/Pagination";

interface HomeProps {
  searchParams: Promise<{
    page?: string;
  }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const resolvedSearchParams = await searchParams;
  const page = resolvedSearchParams.page ? parseInt(resolvedSearchParams.page) : 1;
  const { products, currentPage, totalPages } =
    await getPagiatedProductsWithImages({ page });

  if (products.length === 0) {
    redirect("/");
  }

  return (
    <>
      <Title title="Tienda" subtitle="Todos los productos" className="mb-2" />
      <ProductGrid products={products} />
      <Pagination totalPages={totalPages}/>
    </>
  );
}
