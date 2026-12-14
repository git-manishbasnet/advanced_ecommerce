
import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2">

      {/* Hero content */}
      <div className="space-y-6">
        <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
          New Collection
        </span>

        <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-6xl">
          Everything You Need, All in One Place.
        </h1>

        <p className="max-w-lg text-lg leading-8 text-gray-600">
          Explore quality products, discover new favorites,
          and enjoy a better shopping experience.
        </p>

        <Link
          href="/products"
          className="inline-block rounded-lg bg-gray-900 px-7 py-3 font-semibold text-white transition hover:bg-blue-600"
        >
          Explore Products
        </Link>
      </div>

      {/* Hero visual placeholder */}
      <div className="flex min-h-72 items-center justify-center rounded-2xl bg-gray-100 p-10">
        <p className="text-center text-2xl font-semibold text-gray-400">
          Product Showcase
        </p>
      </div>

    </section>
  );
}
