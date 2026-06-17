/**
 * Returns a number formatted as a USD price string.
 * e.g. formatPrice(19.99) → "$19.99"
 */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

/**
 * Renders a star rating as a string of filled/empty stars.
 * e.g. renderStars(4.5) → "★★★★½"
 */
export function renderStars(rating: number): string {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5 ? 1 : 0
  const empty = 5 - full - half
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty)
}

/**
 * Formats a seconds value into MM:SS display string.
 * e.g. formatCountdown(90) → "01:30"
 */
export function formatCountdown(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/**
 * Creates a debounced version of the provided function.
 *
 * A debounced function delays invoking `fn` until after `delay` milliseconds
 * have elapsed since the last time it was called. Useful for limiting how often
 * expensive operations (like API calls) run in response to rapid user input.
 *
 * @param fn - The function to debounce
 * @param delay - Milliseconds to wait before invoking fn
 *
 * ---
 * BUG 10 (Hard): This debounce implementation is broken.
 * It schedules a new timer on every call but never cancels the previous one,
 * so ALL calls fire after `delay` ms — defeating the purpose of debouncing.
 * ---
 */
export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>

  return function (...args: Parameters<T>) {
    // Missing: clearTimeout(timeoutId)
    timeoutId = setTimeout(() => {
      fn(...args)
    }, delay)
  }
}

/**
 * Clamps a number between min and max (inclusive).
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}
