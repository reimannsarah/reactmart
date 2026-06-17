'use client'

import { useState } from 'react'
import { Product, Category } from '@/types'
import { products as allProducts, CATEGORIES } from '@/data/products'
import ProductCard from '@/components/ProductCard'

const ITEMS_PER_PAGE = 8

export default function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all')
  const [showInStockOnly, setShowInStockOnly] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  // Step 1: filter by category
  const categoryFiltered =
    selectedCategory === 'all'
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory)

  /**
   * BUG 3 (Easy): Inverted stock filter.
   *
   * The checkbox label says "In Stock Only" — users expect to see only
   * products that are available. But the filter condition `p.stock === 0`
   * selects out-of-stock items instead of in-stock ones.
   *
   * The fix: change `p.stock === 0` to `p.stock > 0`.
   */
  const stockFiltered = showInStockOnly
    ? categoryFiltered.filter((p) => p.stock === 0) // BUG: should be p.stock > 0
    : categoryFiltered

  const filteredProducts = stockFiltered

  /**
   * BUG 2 (Easy): Math.floor instead of Math.ceil for total page count.
   *
   * If there are 9 products and ITEMS_PER_PAGE is 8, Math.floor(9/8) = 1,
   * so the last page is never reachable and those products are invisible.
   *
   * The fix: change Math.floor to Math.ceil.
   */
  const totalPages = Math.floor(filteredProducts.length / ITEMS_PER_PAGE) // BUG: should be Math.ceil

  // Reset to page 1 whenever filters change
  const handleCategoryChange = (category: Category) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const handleStockToggle = () => {
    setShowInStockOnly((prev) => !prev)
    setCurrentPage(1)
  }

  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        {/* Category tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat as Category)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* In-stock toggle */}
        <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600">
          <input
            type="checkbox"
            checked={showInStockOnly}
            onChange={handleStockToggle}
            className="w-4 h-4 accent-blue-600"
          />
          In Stock Only
        </label>
      </div>

      {/* Result count */}
      <p className="text-sm text-gray-500 mb-4">
        Showing {currentProducts.length} of {filteredProducts.length} products
      </p>

      {/* Grid */}
      {currentProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {currentProducts.map((product: Product) => (
            /**
             * BUG 1 (Easy): Using `product.name` as the React key instead of `product.id`.
             *
             * React keys must be stable and unique per list. Names are not guaranteed
             * to be unique (two products could share a name), and using a non-ID value
             * can cause React to re-use DOM nodes incorrectly when the list is reordered
             * or filtered, leading to visual glitches and incorrect component state.
             *
             * The fix: change `key={product.name}` to `key={product.id}`.
             */
            <ProductCard key={product.name} product={product} /> // BUG: should be product.id
          ))}
        </div>
      ) : (
        <div className="py-20 text-center text-gray-400">
          <p className="text-lg font-medium">No products found</p>
          <p className="text-sm mt-1">Try adjusting your filters</p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-10">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1.5 rounded-lg text-sm border border-gray-200 text-gray-600 hover:border-blue-500 hover:text-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            ← Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                currentPage === page
                  ? 'bg-blue-600 text-white'
                  : 'border border-gray-200 text-gray-600 hover:border-blue-500 hover:text-blue-600'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-1.5 rounded-lg text-sm border border-gray-200 text-gray-600 hover:border-blue-500 hover:text-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  )
}
