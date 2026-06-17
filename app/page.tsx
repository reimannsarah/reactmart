import ProductGrid from '@/components/ProductGrid'

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Hero */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">
          Shop Everything
        </h1>
        <p className="text-gray-500 mt-1">
          Electronics, clothing, books, and more — all in one place.
        </p>
      </div>

      <ProductGrid />
    </div>
  )
}
