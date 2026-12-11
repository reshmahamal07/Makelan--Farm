// Turning data into text. The same functions as js-base-4's format.js,
// now with types. Pure functions: no page, no React.

import type { Diet } from './types';

const euros = new Intl.NumberFormat('en-FI', { style: 'currency', currency: 'EUR' });

/** 3.5 -> "€3.50". null -> "Ask at the counter". */
export function formatPrice(price: number | null): string {
  if (price === null) return 'Ask at the counter';
  return euros.format(price);
}

/** "gluten-free" -> "Gluten-free" for the badge text. */
export function dietLabel(diet: Diet): string {
  return diet[0].toUpperCase() + diet.slice(1);
}
