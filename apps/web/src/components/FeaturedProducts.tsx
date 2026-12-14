
import ProductCard from "@/components/ProductCard";

// const products = [
//   {
//     name: "Classic Sneakers",
//     price: 3500,
//     category: "Footwear",
//   },
//   {
//     name: "Wireless Headphones",
//     price: 2500,
//     category: "Electronics",
//   },
//   {
//     name: "Smart Watch",
//     price: 4000,
//     category: "Accessories",
//   },
//   {
//     name: "Travel Backpack",
//     price: 1800,
//     category: "Bags",
//   },
//   {
//     name: "Gaming Mouse",
//     price: 1200,
//     category: "Electronics",
//   },
// ];

export default function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Our collection
        </p>

        <h2 className="mt-2 text-3xl font-bold text-gray-900">
          Best Sellers
        </h2>

        <p className="mt-2 text-gray-600">
          Explore some of our popular products.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.name}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}
