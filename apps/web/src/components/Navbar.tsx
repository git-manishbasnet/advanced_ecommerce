
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-tight text-gray-900">
          Advanced<span className="text-blue-600">Store.</span>
        </Link>

        {/* Navigation links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Home
          </Link>

          <Link href="/products" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Products
          </Link>

          <Link href="/categories" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Categories
          </Link>

          <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            About
          </Link>
        </div>

        {/* Cart */}
        <Link
          href="/cart"
          className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-600"
        >
          Cart
        </Link>

      </nav>
    </header>
  );
}
