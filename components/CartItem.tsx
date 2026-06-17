'use client'

import Image from 'next/image'
import Link from 'next/link'
import { CartItem as CartItemType } from '@/types'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/utils'

interface CartItemProps {
  item: CartItemType
}

export default function CartItem({ item }: CartItemProps) {
  const { removeFromCart, updateQuantity } = useCart()
  const { product, quantity } = item

  /**
   * BUG 5 (Medium): Passes `product.name` to `removeFromCart` instead of `product.id`.
   *
   * `removeFromCart` filters the cart by `item.product.id !== productId`, so passing
   * the product's name (a string, but not an ID) means no item ever matches — the
   * Remove button appears to do nothing.
   *
   * The fix: change `product.name` to `product.id`.
   */
  const handleRemove = () => {
    removeFromCart(product.name) // BUG: should be product.id
  }

  const handleQuantityChange = (newQty: number) => {
    updateQuantity(product.id, newQty)
  }

  return (
    <div className="flex gap-4 py-5 border-b border-gray-100 last:border-b-0">
      {/* Thumbnail */}
      <Link href={`/products/${product.id}`} className="flex-shrink-0">
        <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-50 border border-gray-100">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <Link
          href={`/products/${product.id}`}
          className="text-sm font-semibold text-gray-900 hover:text-blue-600 line-clamp-2"
        >
          {product.name}
        </Link>
        <p className="text-xs text-gray-400 capitalize mt-0.5">{product.category}</p>

        {/* Quantity controls */}
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => handleQuantityChange(quantity - 1)}
            className="w-7 h-7 flex items-center justify-center rounded border border-gray-200 text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors text-sm font-medium"
          >
            −
          </button>
          <span className="w-8 text-center text-sm font-medium text-gray-900">
            {quantity}
          </span>
          <button
            onClick={() => handleQuantityChange(quantity + 1)}
            disabled={quantity >= product.stock}
            className="w-7 h-7 flex items-center justify-center rounded border border-gray-200 text-gray-600 hover:border-blue-500 hover:text-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-sm font-medium"
          >
            +
          </button>
        </div>
      </div>

      {/* Price + remove */}
      <div className="flex flex-col items-end justify-between flex-shrink-0">
        <span className="text-sm font-bold text-gray-900">
          {formatPrice(product.price * quantity)}
        </span>
        <button
          onClick={handleRemove}
          className="text-xs text-red-400 hover:text-red-600 transition-colors mt-1"
        >
          Remove
        </button>
      </div>
    </div>
  )
}
