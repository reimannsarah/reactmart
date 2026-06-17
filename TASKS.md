# Feature Tasks 🛠️

There are **5 features** to implement, ranging from easy to hard. Each task is self-contained and can be done in any order (though fixing the related bugs first will make testing easier).

Placeholders (`// TASK N:` comments) in the source mark suggested insertion points.

---

## Task 1 — Sort by Price _(Easy)_

**What to build:** A "Sort by" dropdown above the product grid that re-orders the displayed products without removing any of them.

**Requirements:**
- Three options: Default (original order), Price: Low → High, Price: High → Low
- Sorting must respect any active category filter and in-stock toggle — sorted products should still be the filtered subset
- Selecting a sort option should not reset the current page

**Where to work:** `components/ProductGrid.tsx`

**Concepts:** `useState`, array `.sort()`, derived state

---

## Task 2 — Clear Cart Button _(Easy–Medium)_

**What to build:** A "Clear Cart" button on the cart page that empties the entire cart in one click.

**Requirements:**
- Add a `clearCart` function to `CartContext` that sets `items` back to `[]`
- Export `clearCart` from the context type so components can use it
- Add the button to `app/cart/page.tsx` (there's a comment marking the spot)
- The button should only appear when the cart is non-empty (it won't show on an empty cart anyway since the page redirects, but keep the guard)
- Optional: show a confirmation dialog before clearing

**Where to work:** `context/CartContext.tsx` and `app/cart/page.tsx`

**Concepts:** Context API, state updates, conditional rendering

---

## Task 3 — Filter by Minimum Rating _(Medium)_

**What to build:** A rating filter in the product grid that hides products below a chosen star threshold.

**Requirements:**
- A `<select>` (or a set of clickable star buttons) with options: Any Rating, 2★+, 3★+, 4★+
- The filter must compose with the existing category filter and in-stock toggle — all three work together
- Reset to page 1 whenever the rating filter changes
- Display the filtered count accurately

**Where to work:** `components/ProductGrid.tsx`

**Concepts:** Derived state from multiple filter conditions, composing filters

---

## Task 4 — Persist Cart to `localStorage` _(Medium–Hard)_

**What to build:** The cart currently resets on every page refresh. Make it survive reloads using `localStorage`.

**Requirements:**
- On mount, read any previously saved cart from `localStorage` and initialise state with it
- Whenever `items` changes, write the updated cart to `localStorage`
- Handle the case where `localStorage` is unavailable (e.g., SSR, private browsing, or storage quota exceeded) — wrap access in a try/catch
- Validate that the stored data is the expected shape before applying it (a simple `Array.isArray` check is fine)

**Where to work:** `context/CartContext.tsx`

**Concepts:** `useEffect` for side effects, JSON serialisation, SSR-safe browser API access, error handling

---

## Task 5 — Coupon Code System _(Hard)_

**What to build:** A coupon code input on the checkout page that applies a discount and updates the order total in real time.

**Valid coupons:**

| Code | Discount |
|------|----------|
| `SAVE10` | 10% off the subtotal |
| `SAVE20` | 20% off the subtotal |
| `FREESHIP` | Free shipping (sets shipping cost to $0) |
| `WELCOME` | $15 flat off (minimum order $50) |

**Requirements:**
- An input field + "Apply" button (or apply on Enter)
- Show a green success message when a valid code is applied, and a red error message for invalid ones
- The `OrderSummary` component must reflect the discount — update the props you pass to it (or lift the discount state so both the form and the summary can access it)
- A "Remove" link to un-apply the coupon
- `WELCOME` should show an error if the subtotal is under $50

**Where to work:** `app/checkout/page.tsx` and `components/OrderSummary.tsx` (you'll likely need to update its props)

**Concepts:** Controlled inputs, derived state, lifting state, conditional rendering, prop drilling vs. context

---

## Suggested Order

If you want a smooth progression:

1. Fix the bugs first (especially Bug 7 — the cart total — so you can see correct values while building Tasks 2–5)
2. Task 1 (sort) — pure UI state, good warm-up
3. Task 2 (clear cart) — touch Context for the first time
4. Task 3 (rating filter) — compose filter logic
5. Task 4 (localStorage) — asynchronous effect with error handling
6. Task 5 (coupons) — state lifting + cross-component interaction
