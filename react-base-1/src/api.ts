
import type { Product } from './types';

const API_URL = 'https://vectorsigma.org/briefer/api/v1';
const CUSTOMER_NUMBER = '1';

export async function fetchProducts(): Promise<Product[]> {
  const url = new URL(`${API_URL}/items`);
  url.searchParams.set('customer', CUSTOMER_NUMBER);

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Could not load products (${response.status})`);
  }

  const data = await response.json();

  return Array.isArray(data.items) ? data.items : [];
}
