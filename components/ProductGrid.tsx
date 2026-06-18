"use client";

import { useMemo, useState } from "react";
import { Product, Category } from "@/types";
import { products as allProducts, CATEGORIES } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const ITEMS_PER_PAGE = 8;

export default function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortByPrice, setSortByPrice] = useState<string>("default");
  const [filterByRating, setFilterByRating] = useState<string>("");

  const processedProducts = useMemo(() => {
    let result = allProducts;

    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }
    if (showInStockOnly) {
      result = result.filter((p) => p.stock > 0);
    }
    const threshold = Number(filterByRating);
    result = result.filter((p) => p.rating >= threshold);

    if (sortByPrice === "ascending") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortByPrice === "descending") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, showInStockOnly, filterByRating, sortByPrice]);

  const totalPages = Math.ceil(processedProducts.length / ITEMS_PER_PAGE);

  // Reset to page 1 whenever filters change
  const handleCategoryChange = (category: Category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleStockToggle = () => {
    setShowInStockOnly((prev) => !prev);
    setCurrentPage(1);
  };

  const currentProducts = processedProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  return (
    <div>
      {/* Sorting */}
      <div className="mb-6">
        <label htmlFor="sort-by-price">Sort by price:</label>
        <select
          id="sort-by-price"
          value={sortByPrice}
          onChange={(e) => setSortByPrice(e.target.value)}
        >
          <option value="default">Default</option>
          <option value="ascending">Price low to high</option>
          <option value="descending">Price high to low</option>
        </select>
      </div>
      <div className="mb-6">
        <label htmlFor="filter-by-rating">Filter by rating:</label>
        <select
          id="filter-by-rating"
          value={filterByRating}
          onChange={(e) => {
            setCurrentPage(1);
            setFilterByRating(e.target.value);
          }}
        >
          <option value="" disabled hidden>
            Choose an option...
          </option>
          <option value="0">None</option>
          <option value="1">1 Star</option>
          <option value="2">2 Stars</option>
          <option value="3">3 Stars</option>
          <option value="4">4 Stars</option>
          <option value="5">5 Stars</option>
        </select>
      </div>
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
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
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
        Showing {currentProducts.length} of {processedProducts.length} products
      </p>

      {/* Grid */}
      {currentProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {currentProducts.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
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
                  ? "bg-blue-600 text-white"
                  : "border border-gray-200 text-gray-600 hover:border-blue-500 hover:text-blue-600"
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
  );
}
