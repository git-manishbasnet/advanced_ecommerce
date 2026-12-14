interface Product {
  name: string;
  price: number;
  category: string;
}
interface ProductCardProps {
  product: Product;//This means the product property must be an object containing a name (string), price (number), and category (string).
}
export default function ProductCard({ product }: ProductCardProps) {
  // console.log(product);
  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      {/* Product image placeholder */}
      <div className="flex h-56 items-center justify-center bg-gray-100">
        <span className="text-sm text-gray-400">Product Image</span>
      </div>

      {/* Product information */}
      <div className="space-y-2 p-4">
        <p className="text-sm text-gray-500">
          {product.category}
        </p>

        <h3 className="font-semibold text-gray-900">
          {product.name}
        </h3>

        <p className="font-bold text-gray-900">
          Rs. {product.price.toLocaleString()}
        </p>
      </div>
    </article>
  );
}