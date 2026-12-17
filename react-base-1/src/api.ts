import type { Product } from './types';

const API_URL = 'https://vectorsigma.org/briefer/api/v1';
const CUSTOMER_NUMBER = '1';

export type ProductsPage = {
  items: Product[];
  nextCursor: string | null;
};

export class RetryAfterError extends Error {
  retryAfterMs: number;

  constructor(message: string, retryAfterMs: number) {
    super(message);
    this.name = 'RetryAfterError';
    this.retryAfterMs = retryAfterMs;
  }
}

export async function fetchProducts(cursor?: string): Promise<ProductsPage> {
  const url = new URL(`${API_URL}/items`);
  url.searchParams.set('customer', CUSTOMER_NUMBER);
  if (cursor) {
    url.searchParams.set('cursor', cursor);
  }

  const response = await fetch(url.toString());

  // On 429, throw a special error that includes Retry-After (in ms)
  if (response.status === 429) {
    const retryAfterHeader = response.headers.get('Retry-After');
    const retryAfterSeconds = retryAfterHeader ? Number(retryAfterHeader) : 1;
    const retryAfterMs =
      (Number.isFinite(retryAfterSeconds) ? retryAfterSeconds : 1) * 1000;
    throw new RetryAfterError('Rate limited (429)', retryAfterMs);
  }

  if (!response.ok) {
    throw new Error(`Could not load products (${response.status})`);
  }

  const data = await response.json();

  // Support common pagination shapes:
  // If `next` is a full URL or path containing `cursor=...`, extract the cursor value.
  let nextCursor: string | null = null;
  const rawNext = data.nextCursor ?? data.next_cursor ?? data.next ?? null;

  if (typeof rawNext === 'string' && rawNext.length > 0) {
    try {
      const parsed = new URL(rawNext, 'https://vectorsigma.org');
      nextCursor = parsed.searchParams.get('cursor') ?? rawNext;
    } catch {
      nextCursor = rawNext;
    }
  }

  return {
    items: Array.isArray(data.items) ? data.items : [],
    nextCursor,
  };
}
