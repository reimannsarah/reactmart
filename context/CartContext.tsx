'use client'

import React, { createContext, useContext, useState, useMemo } from 'react'
import { CartItem, Product } from '@/types'

interface CartContextType {
  items: CartItem[]
  cartTotal: number
  cartCount: number
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  /**
   * BUG 7 (Medium): Empty dependency array causes cartTotal to be calculated
   * only once on mount — when `items` is still an empty array. It will always
   * return 0 regardless of what gets added to the cart.
   *
   * The fix: replace [] with [items] in the dependency array.
   */
  const cartTotal = useMemo(() => {
    return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  /**
   * BUG 4 (Medium): Off-by-one error when updating an existing cart item.
   *
   * When the product is already in the cart (existingIndex >= 0), we want to
   * increment its quantity. But the map check uses `existingIndex + 1` instead
   * of `existingIndex`, so it always updates the *next* item in the array.
   *
   * If the item is last in the array, no index matches and the quantity never
   * updates — it silently fails. If there are multiple items, the *wrong* one
   * gets its quantity changed.
   *
   * The fix: change `existingIndex + 1` to `existingIndex`.
   */
  const addToCart = (product: Product, quantity: number = 1) => {
    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.product.id === product.id
      )

      if (existingIndex >= 0) {
        return prevItems.map((item, index) =>
          index === existingIndex + 1 // BUG: should be existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }

      return [...prevItems, { product, quantity }]
    })
  }

  const removeFromCart = (productId: string) => {
    setItems((prevItems) =>
      prevItems.filter((item) => item.product.id !== productId)
    )
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    )
  }

  return (
    <CartContext.Provider
      value={{ items, cartTotal, cartCount, addToCart, removeFromCart, updateQuantity }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
