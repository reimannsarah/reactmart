"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import CartItem from "@/components/CartItem";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, cartTotal, emptyCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Your cart is empty
        </h1>
        <p className="text-gray-500 mb-6">Add some products to get started.</p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">
        Your Cart ({items.length} {items.length === 1 ? "item" : "items"})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Items list */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-100 px-6">
            {items.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </div>
          <div className="flex justify-end">
            <button
              onClick={() => emptyCart()}
              className="text-center py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors pr-5 pl-5 mt-5"
            >
              Empty cart
            </button>
          </div>
          <div className="mt-4">
            <Link href="/" className="text-sm text-blue-600 hover:underline">
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Summary panel */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 sticky top-24">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Order Summary
            </h2>

            <div className="space-y-2 text-sm mb-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex justify-between text-gray-600"
                >
                  <span className="truncate mr-4">
                    {item.product.name}{" "}
                    <span className="text-gray-400">×{item.quantity}</span>
                  </span>
                  <span>{formatPrice(item.product.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 mb-6">
              <div className="flex justify-between font-bold text-gray-900">
                <span>Total</span>
                {/* Note: cartTotal will always show $0.00 until Bug 7 is fixed */}
                <span>{formatPrice(cartTotal)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="block w-full text-center py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Proceed to Checkout
            </Link>

            {/*
              TASK 2: Add a "Clear Cart" button here.
              It should remove all items from the cart at once.
              You'll need to add a clearCart function to CartContext first.
            */}
          </div>
        </div>
      </div>
    </div>
  );
}
