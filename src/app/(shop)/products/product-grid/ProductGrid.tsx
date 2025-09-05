import { ProductGridItem } from "@/components/products/product-grid/ProductGridItem";
import { Product } from "@/interfaces/product.interface"

interface Props {
    products: Product[];
}

export const ProductGrid = ({products}: Props) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 mb-10">
      {
        products.map((product) => (
          <ProductGridItem key={product.slug} product={product}/>
        ))
      }
    </div>
  )
}
