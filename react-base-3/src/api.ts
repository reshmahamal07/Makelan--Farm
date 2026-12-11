// Talking to the course API. Nothing here touches React: plain async functions.

import { API } from './config';
import type { Item } from './types';

type Page = { items: Item[]; next: string | null; total: number };

// STEP 5: an error that knows the status and Retry-After header
export class ApiError extends Error {
  status: number;
  retryAfter: number | null;

  constructor(status: number, retryAfter: number | null) {
    super(`HTTP ${status}`);
    this.status = status;
    this.retryAfter = retryAfter;
  }
}

/** fetch + res.ok check + JSON, like getJSON in js-base-4. */
async function getJSON<T>(url: URL, signal: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  if (!res.ok) {
    const wait = Number(res.headers.get('Retry-After'));
    throw new ApiError(res.status, wait > 0 ? wait : null);
  }
  return res.json() as Promise<T>;
}

/** Every item on the menu: follows the API's cursor until there is no next page. */
export async function getItems(customer: number, signal: AbortSignal): Promise<Item[]> {
  const all: Item[] = [];
  let cursor: string | null = null;
  do {
    const url = new URL(API + '/items');
    url.searchParams.set('customer', String(customer));
    url.searchParams.set('limit', '50');
    if (cursor) url.searchParams.set('cursor', cursor);
    
    // Uncomment the line below to test the 429 retry logic later!
    // url.searchParams.set('simulate', '429');

    const page: Page = await getJSON<Page>(url, signal);
    all.push(...page.items);
    cursor = page.next;
  } while (cursor);
  return all;
}