# Bug Hunt 🐛

There are **10 bugs** hidden in this codebase, ranging from easy to hard. Each one compiles and type-checks without errors — the problems only show up at runtime or through subtle incorrect behaviour.

Your goal: find each bug, understand *why* it's wrong, and fix it.

---

## The Bugs

### Easy

**Bug 1 — Wrong React key**
_Symptom:_ A React warning in the console about keys; in certain scenarios (reordering/filtering the product grid) components hold stale state.
_Hint:_ When rendering a list of items, the `key` prop should uniquely and stably identify each element. Is the value being used as a key guaranteed to be unique?

---

**Bug 2 — Pagination math**
_Symptom:_ The last "page" of products in the grid is never reachable — those products simply never appear.
_Hint:_ When dividing items into pages, how do you calculate the total number of pages when the items don't divide evenly? Which `Math` function is correct here?

---

**Bug 3 — Inverted filter condition**
_Symptom:_ Enabling the "In Stock Only" checkbox shows the *wrong* products — the ones that are unavailable.
_Hint:_ Stock is stored as a number. What condition means a product IS in stock vs. IS NOT in stock?

---

### Medium

**Bug 4 — Off-by-one in array update**
_Symptom:_ Adding more of an item that's already in the cart does nothing (if it's the only item) or increments the *wrong* item's quantity (if there are multiple).
_Hint:_ When you find an item's position in an array and then want to update that position, double-check the index arithmetic.

---

**Bug 5 — Wrong identifier passed to a function**
_Symptom:_ Clicking "Remove" on a cart item does nothing. The item stays in the cart no matter how many times you click.
_Hint:_ `removeFromCart` looks up items by a specific field. Check what the caller is actually passing — are both strings, but are they the same string?

---

**Bug 6 — Stale closure in `setInterval`**
_Symptom:_ The flash sale countdown timer on the product detail page freezes — it shows the initial value and never counts down.
_Hint:_ When a state variable is read inside a `setInterval` callback and the effect has no dependencies, what value does the closure capture? How can you always access the *current* state inside an interval without re-creating it every second?

---

**Bug 7 — Incorrect `useMemo` dependency array**
_Symptom:_ The cart total always shows `$0.00`, even after adding multiple items.
_Hint:_ `useMemo` recomputes when its dependencies change. If the dependency array is `[]`, when does it recompute?

---

### Hard

**Bug 8 — Memory leak: missing event listener cleanup**
_Symptom:_ Not immediately visible, but every time the Header mounts, an additional `scroll` listener is added to `window` and never removed. In a long session this causes memory growth and potential state-update-on-unmounted-component warnings.
_Hint:_ `useEffect` accepts a cleanup function as its return value. What happens to event listeners added inside an effect that returns nothing?

---

**Bug 9 — Race condition in async search**
_Symptom:_ Searching quickly (especially with network throttling enabled in DevTools) occasionally shows results for an *older* query, not the current one. The displayed results feel "jumpy" or incorrect.
_Hint:_ Multiple async requests are in-flight simultaneously. If request A starts before request B but finishes after it, which result gets displayed? How can you ensure only the *latest* request's result is applied?

---

**Bug 10 — Broken `debounce` implementation**
_Symptom:_ The search fires on every keystroke rather than waiting for the user to stop typing. This makes Bug 9 (the race condition) much easier to trigger.
_Hint:_ A debounce function should cancel the previous timer before scheduling a new one. Look at `lib/utils.ts` — is the previous timer being cancelled?

---

## Tips

- Start by reproducing the symptom in the browser, then trace back to the source.
- Use React DevTools (Components tab) to inspect state, and the Console to spot warnings.
- Bugs 9 and 10 are related — fixing 10 reduces (but doesn't eliminate) 9.
- Bugs 4 and 7 are both in `context/CartContext.tsx`.
- Don't look at the inline code comments until you're truly stuck — they contain spoilers.
