import type { Product } from './types';

const API_URL = 'https://vectorsigma.org/briefer/api/v1';
const CUSTOMER_NUMBER = '1';

export async function fetchProducts(): Promise<Product[]> {
  const url = new URL(`${API_URL}/items`);
  url.searchParams.set('customer', CUSTOMER_NUMBER);

  const maxAttempts = 4;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const response = await fetch(url.toString());

    // Retry on 429 (Too Many Requests)
    if (response.status === 429 && attempt < maxAttempts) {
      const retryAfterHeader = response.headers.get('Retry-After');
      const retryAfterSeconds = retryAfterHeader ? Number(retryAfterHeader) : 1;
      const waitMs = (Number.isFinite(retryAfterSeconds) ? retryAfterSeconds : 1) * 1000;

      await new Promise((resolve) => setTimeout(resolve, waitMs));
      continue;
    }

    if (!response.ok) {
      throw new Error(`Could not load products (${response.status})`);
    }

    const data = await response.json();
    return Array.isArray(data.items) ? data.items : [];
  }

  throw new Error('Could not load products (429)');
}
