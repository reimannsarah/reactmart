# ReactMart — Interview Practice Project

A realistic Next.js 14 ecommerce app built specifically for React interview practice. It ships with **10 intentional bugs** to find and fix, and **5 feature tasks** to implement.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React Context API** (no external state library)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## App Structure

```
app/
  page.tsx               # Home — product grid with filters
  products/[id]/page.tsx # Product detail with flash sale countdown
  cart/page.tsx          # Cart with line items and total
  checkout/page.tsx      # Checkout form with shipping options
components/
  Header.tsx             # Sticky nav with search and cart count
  ProductGrid.tsx        # Filterable, paginated product grid
  ProductCard.tsx        # Individual product card
  SearchBar.tsx          # Async search with dropdown
  CartItem.tsx           # Cart line item with quantity controls
  OrderSummary.tsx       # Order summary panel
context/
  CartContext.tsx        # Global cart state
data/
  products.ts            # 20 mock products across 4 categories
lib/
  utils.ts               # Shared utilities (formatPrice, debounce, etc.)
types/
  index.ts               # Shared TypeScript types
```

## Your Challenge

### 1. Find and Fix the Bugs

See **BUGS.md** for descriptions of all 10 bugs (symptoms and hints, no spoilers).

Bugs are distributed across easy → hard:
- **Easy (1–3):** Straightforward logic mistakes visible right away
- **Medium (4–7):** Require understanding React state, closures, and hooks
- **Hard (8–10):** Async behaviour, memory management, and subtle timing issues

### 2. Implement the Features

See **TASKS.md** for all 5 feature specs.

Tasks range from easy → hard:
- **Easy:** Sort by price, clear cart button
- **Medium:** Rating filter, localStorage persistence
- **Hard:** Coupon code system

## Tips

- **React DevTools** is essential — use the Components tab to inspect state and the Profiler to spot unnecessary renders.
- **Network tab** → enable Fast 3G throttling to make the race condition (Bug 9) easily reproducible.
- The code comments throughout the files contain hints (and eventually spoilers) — read them when stuck.
- Bugs 9 and 10 are designed to interact: fixing 10 reduces how often 9 manifests.
- If you want to verify your bug fixes are correct, ask your interviewer or mentor — this project has no automated test suite (adding one would make a great bonus task!).
