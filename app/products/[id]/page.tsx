'use client'

import { useEffect, useState } from 'react'
import { useParams, notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getProductById } from '@/data/products'
import { useCart } from '@/context/CartContext'
import { formatPrice, formatCountdown } from '@/lib/utils'

export default function ProductDetailPage() {
  const params = useParams()
  const product = getProductById(params.id as string)

  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [addedFeedback, setAddedFeedback] = useState(false)

  // Countdown state: seconds remaining in the flash sale
  const [timeLeft, setTimeLeft] = useState(() => {
    if (!product?.isFlashSale || !product.flashSaleEndsAt) return 0
    return Math.max(0, Math.floor((product.flashSaleEndsAt - Date.now()) / 1000))
  })

  /**
   * BUG 6 (Medium): Stale closure in setInterval.
   *
   * `timeLeft` is captured once when the effect runs (on mount), because the
   * dependency array is empty. Every tick calls `setTimeLeft(timeLeft - 1)`
   * where `timeLeft` is always the INITIAL value — so the displayed time
   * oscillates between the initial value and (initial - 1) and never counts
   * down properly. The `if (timeLeft <= 1)` guard also never triggers.
   *
   * The fix: use the functional update form — `setTimeLeft((t) => t - 1)` —
   * so the state updater always receives the current value, not a stale one.
   * The interval can then be cleaned up with a ref or by checking `t <= 1`
   * inside the updater.
   */
  useEffect(() => {
    if (!product?.isFlashSale || timeLeft <= 0) return

    const interval = setInterval(() => {
      setTimeLeft(timeLeft - 1) // BUG: stale closure — should be (t) => t - 1
      if (timeLeft <= 1) {
        clearInterval(interval)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, []) // BUG: missing timeLeft dep — but the real fix is functional update above

  if (!product) {
    notFound()
  }

  const isOutOfStock = product.stock === 0
  const maxQty = Math.min(product.stock, 10)

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      addToCart(product, quantity)
      setAddedFeedback(true)
      setTimeout(() => setAddedFeedback(false), 2000)
    }
  }

  const ratingStars = Array.from({ length: 5 }, (_, i) => {
    const filled = i < Math.floor(product.rating)
    const half = !filled && i < product.rating
    return (
      <svg
        key={i}
        className={`w-5 h-5 ${filled ? 'text-amber-400' : half ? 'text-amber-300' : 'text-gray-200'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    )
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <span>/</span>
        <span className="capitalize">{product.category}</span>
        <span>/</span>
        <span className="text-gray-600 truncate max-w-xs">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image */}
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
          {product.isFlashSale && (
            <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-lg">
              ⚡ FLASH SALE
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <p className="text-sm text-gray-400 capitalize mb-2">{product.category}</p>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">{ratingStars}</div>
            <span className="text-sm text-gray-500">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          {/* Flash sale countdown */}
          {product.isFlashSale && timeLeft > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 mb-4">
              <p className="text-sm text-red-700 font-medium">
                ⚡ Flash sale ends in{' '}
                <span className="font-mono text-red-800 font-bold">
                  {formatCountdown(timeLeft)}
                </span>
              </p>
            </div>
          )}

          {/* Price */}
          <div className="mb-6">
            <span className="text-3xl font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

          {/* Stock status */}
          <div className="mb-4">
            {isOutOfStock ? (
              <span className="inline-flex items-center gap-1.5 text-sm text-red-600 font-medium">
                <span className="w-2 h-2 bg-red-500 rounded-full" />
                Out of Stock
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-sm text-green-600 font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                In Stock ({product.stock} available)
              </span>
            )}
          </div>

          {/* Quantity + Add to cart */}
          {!isOutOfStock && (
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  −
                </button>
                <span className="px-4 py-2 text-sm font-semibold text-gray-900 border-x border-gray-200">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                  className="px-3 py-2 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 py-2.5 px-6 rounded-lg font-semibold text-sm bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                {addedFeedback ? '✓ Added to Cart!' : 'Add to Cart'}
              </button>
            </div>
          )}

          <Link
            href="/cart"
            className="text-center text-sm text-blue-600 hover:underline"
          >
            View Cart →
          </Link>
        </div>
      </div>
    </div>
  )
}
