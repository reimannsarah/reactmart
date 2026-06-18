"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Product } from "@/types";
import { debounce } from "@/lib/utils";
import { products as allProducts } from "@/data/products";

async function fetchSearchResults(query: string): Promise<Product[]> {
  const delay = Math.random() * 600 + 100;
  await new Promise((resolve) => setTimeout(resolve, delay));

  if (!query.trim()) return [];

  return allProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()),
  );
}

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const queryIdRef = useRef(0);
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const performSearch = async (searchQuery: string) => {
    const queryId = queryIdRef.current += 1;
    if (!searchQuery.trim()) {
      setResults([]);
      setShowDropdown(false);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const data = await fetchSearchResults(searchQuery);
    if (queryId === queryIdRef.current) {
      setResults(data);
      setIsLoading(false);
      setShowDropdown(true);
    }
    return;
  };

  // useRef keeps the debounced function stable across re-renders
  const debouncedSearch = useRef(debounce(performSearch, 300)).current;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    if (!value.trim()) {
      setShowDropdown(false);
      setResults([]);
    }
    debouncedSearch(value);
  };

  const closeDropdown = () => {
    setShowDropdown(false);
    setQuery("");
    setResults([]);
  };

  return (
    <div className="relative w-full">
      {/* Input */}
      <div className="relative">
        <svg
          className="absolute left-3 top-2.5 h-4 w-4 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => results.length > 0 && setShowDropdown(true)}
          onBlur={() => setTimeout(closeDropdown, 150)}
          placeholder="Search products…"
          className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        {isLoading && (
          <div className="absolute right-3 top-2.5">
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
          {results.length > 0 ? (
            <ul className="max-h-72 overflow-y-auto divide-y divide-gray-100">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products/${product.id}`}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                    onClick={closeDropdown}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-gray-500 capitalize">
                        {product.category}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-blue-600 flex-shrink-0">
                      ${product.price.toFixed(2)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            !isLoading && (
              <div className="px-4 py-6 text-center text-sm text-gray-500">
                No products found for &ldquo;{query}&rdquo;
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
