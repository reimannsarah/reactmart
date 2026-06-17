export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: 'electronics' | 'clothing' | 'books' | 'home'
  image: string
  stock: number
  rating: number
  reviewCount: number
  isFlashSale?: boolean
  flashSaleEndsAt?: number // Unix timestamp (ms)
}

export interface CartItem {
  product: Product
  quantity: number
}

export type Category = 'all' | 'electronics' | 'clothing' | 'books' | 'home'

export type ShippingMethod = 'standard' | 'express' | 'overnight'
