import { Product } from '@/types'

// Flash sale ends 2 hours from now
const FLASH_SALE_END = Date.now() + 2 * 60 * 60 * 1000

export const products: Product[] = [
  // Electronics
  {
    id: 'elec-001',
    name: 'Wireless Noise-Cancelling Headphones',
    description:
      'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio. Perfect for travel, work, and everyday listening.',
    price: 79.99,
    category: 'electronics',
    image: 'https://placehold.co/400x400/3b82f6/ffffff?text=Headphones',
    stock: 24,
    rating: 4.5,
    reviewCount: 312,
    isFlashSale: true,
    flashSaleEndsAt: FLASH_SALE_END,
  },
  {
    id: 'elec-002',
    name: 'Adjustable Laptop Stand',
    description:
      'Ergonomic aluminum laptop stand with six height settings. Compatible with MacBooks, notebooks, and tablets up to 17 inches.',
    price: 49.99,
    category: 'electronics',
    image: 'https://placehold.co/400x400/3b82f6/ffffff?text=Laptop+Stand',
    stock: 58,
    rating: 4.3,
    reviewCount: 189,
  },
  {
    id: 'elec-003',
    name: 'USB-C 7-in-1 Hub',
    description:
      'Expand your ports with HDMI 4K, 3x USB-A, SD card reader, and 100W PD pass-through charging. Plug-and-play, no drivers required.',
    price: 35.99,
    category: 'electronics',
    image: 'https://placehold.co/400x400/3b82f6/ffffff?text=USB+Hub',
    stock: 0,
    rating: 4.1,
    reviewCount: 94,
  },
  {
    id: 'elec-004',
    name: 'Smart Watch Series X',
    description:
      'Track fitness, sleep, and heart rate. Supports GPS, NFC payments, and 50+ workout modes. Water-resistant up to 50 meters.',
    price: 199.99,
    category: 'electronics',
    image: 'https://placehold.co/400x400/3b82f6/ffffff?text=Smart+Watch',
    stock: 15,
    rating: 4.7,
    reviewCount: 521,
  },
  {
    id: 'elec-005',
    name: 'Portable Bluetooth Speaker',
    description:
      'Waterproof IPX7 speaker with 360° surround sound and 20-hour playtime. Pairs to two devices simultaneously.',
    price: 59.99,
    category: 'electronics',
    image: 'https://placehold.co/400x400/3b82f6/ffffff?text=Speaker',
    stock: 33,
    rating: 4.4,
    reviewCount: 278,
  },

  // Clothing
  {
    id: 'clth-001',
    name: 'Classic Crew-Neck T-Shirt',
    description:
      '100% organic cotton, pre-washed for softness. Available in 12 colors. Relaxed fit with reinforced seams for durability.',
    price: 19.99,
    category: 'clothing',
    image: 'https://placehold.co/400x400/10b981/ffffff?text=T-Shirt',
    stock: 120,
    rating: 4.2,
    reviewCount: 834,
  },
  {
    id: 'clth-002',
    name: 'Slim-Fit Denim Jacket',
    description:
      'Vintage-washed denim with brass button closures and two chest pockets. A timeless layering piece for any wardrobe.',
    price: 89.99,
    category: 'clothing',
    image: 'https://placehold.co/400x400/10b981/ffffff?text=Denim+Jacket',
    stock: 0,
    rating: 4.6,
    reviewCount: 203,
  },
  {
    id: 'clth-003',
    name: 'Performance Running Shoes',
    description:
      'Lightweight mesh upper with responsive foam cushioning. Ideal for road running and gym workouts. Reflective heel detail.',
    price: 129.99,
    category: 'clothing',
    image: 'https://placehold.co/400x400/10b981/ffffff?text=Running+Shoes',
    stock: 42,
    rating: 4.5,
    reviewCount: 417,
  },
  {
    id: 'clth-004',
    name: 'Merino Wool Crewneck Sweater',
    description:
      'Luxuriously soft 100% merino wool. Naturally temperature-regulating and odor-resistant. Machine washable.',
    price: 74.99,
    category: 'clothing',
    image: 'https://placehold.co/400x400/10b981/ffffff?text=Sweater',
    stock: 28,
    rating: 4.8,
    reviewCount: 156,
  },
  {
    id: 'clth-005',
    name: 'Waterproof Rain Jacket',
    description:
      'Seam-sealed shell with adjustable hood and pit zips. Packable into its own pocket. Rated for heavy rain.',
    price: 149.99,
    category: 'clothing',
    image: 'https://placehold.co/400x400/10b981/ffffff?text=Rain+Jacket',
    stock: 17,
    rating: 4.4,
    reviewCount: 92,
  },

  // Books
  {
    id: 'book-001',
    name: 'Clean Code',
    description:
      'Robert C. Martin\'s definitive guide to writing readable, maintainable software. A must-read for every professional developer.',
    price: 39.99,
    category: 'books',
    image: 'https://placehold.co/400x400/f59e0b/ffffff?text=Clean+Code',
    stock: 75,
    rating: 4.7,
    reviewCount: 1204,
  },
  {
    id: 'book-002',
    name: 'The Pragmatic Programmer',
    description:
      'From journeyman to master — timeless lessons on software craftsmanship, career development, and practical programming techniques.',
    price: 44.99,
    category: 'books',
    image: 'https://placehold.co/400x400/f59e0b/ffffff?text=Pragmatic+Programmer',
    stock: 53,
    rating: 4.8,
    reviewCount: 987,
  },
  {
    id: 'book-003',
    name: 'JavaScript: The Good Parts',
    description:
      'Douglas Crockford distills the best features of JavaScript into a concise guide. Essential reading for anyone serious about JS.',
    price: 29.99,
    category: 'books',
    image: 'https://placehold.co/400x400/f59e0b/ffffff?text=JS+Good+Parts',
    stock: 0,
    rating: 4.3,
    reviewCount: 673,
  },
  {
    id: 'book-004',
    name: 'Design Patterns: Gang of Four',
    description:
      'The classic software engineering reference covering 23 patterns for flexible, reusable object-oriented software.',
    price: 54.99,
    category: 'books',
    image: 'https://placehold.co/400x400/f59e0b/ffffff?text=Design+Patterns',
    stock: 31,
    rating: 4.5,
    reviewCount: 541,
  },
  {
    id: 'book-005',
    name: 'You Don\'t Know JS (Box Set)',
    description:
      'Kyle Simpson\'s six-part deep dive into JavaScript\'s core mechanics. Covers scope, closures, this, prototypes, async, and ES6+.',
    price: 89.99,
    category: 'books',
    image: 'https://placehold.co/400x400/f59e0b/ffffff?text=YDKJS',
    stock: 22,
    rating: 4.9,
    reviewCount: 329,
  },

  // Home
  {
    id: 'home-001',
    name: 'LED Architect Desk Lamp',
    description:
      'Five color temperatures, stepless dimming, and a USB-A charging port built into the base. Eye-care mode reduces flicker.',
    price: 39.99,
    category: 'home',
    image: 'https://placehold.co/400x400/8b5cf6/ffffff?text=Desk+Lamp',
    stock: 49,
    rating: 4.4,
    reviewCount: 267,
  },
  {
    id: 'home-002',
    name: 'Ceramic Coffee Mug Set (4-Pack)',
    description:
      'Artisan-style ceramic mugs in four earthy tones. Microwave and dishwasher safe. 12 oz capacity each.',
    price: 24.99,
    category: 'home',
    image: 'https://placehold.co/400x400/8b5cf6/ffffff?text=Mug+Set',
    stock: 84,
    rating: 4.6,
    reviewCount: 441,
  },
  {
    id: 'home-003',
    name: 'Linen Throw Pillow Cover',
    description:
      'Woven linen blend with hidden zipper. Fits standard 18"x18" inserts. Available in neutral and bold color palettes.',
    price: 18.99,
    category: 'home',
    image: 'https://placehold.co/400x400/8b5cf6/ffffff?text=Throw+Pillow',
    stock: 0,
    rating: 4.1,
    reviewCount: 88,
  },
  {
    id: 'home-004',
    name: 'Bamboo Cutting Board Set',
    description:
      'Set of three sustainably sourced bamboo boards in graduated sizes. Juice grooves, grip feet, and hanging loops included.',
    price: 29.99,
    category: 'home',
    image: 'https://placehold.co/400x400/8b5cf6/ffffff?text=Cutting+Board',
    stock: 67,
    rating: 4.5,
    reviewCount: 312,
  },
  {
    id: 'home-005',
    name: 'Floating Wall Shelves (Set of 3)',
    description:
      'Solid pine shelves with invisible brackets. Holds up to 30 lbs each. Includes all mounting hardware.',
    price: 44.99,
    category: 'home',
    image: 'https://placehold.co/400x400/8b5cf6/ffffff?text=Wall+Shelves',
    stock: 38,
    rating: 4.3,
    reviewCount: 174,
  },
]

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id)

export const CATEGORIES = ['all', 'electronics', 'clothing', 'books', 'home'] as const
