export const API_URL = "https://vectorsigma.org/briefer/api/v1";
export const CUSTOMER_NUMBER = "1";

export class ApiError extends Error {
  status: number;
  retryAfter: number | null;

  constructor(status: number, retryAfter: number | null) {
    super(`HTTP ${status}`);
    this.status = status;
    this.retryAfter = retryAfter;
  }
}

export async function fetchProducts(cursor: string | null = null) {
  const url = new URL(`${API_URL}/items`);
  url.searchParams.set("customer", CUSTOMER_NUMBER);

  if (cursor) {
    url.searchParams.set("cursor", cursor);
  }

  const res = await fetch(url.toString());
  
  if (!res.ok) {
    const wait = Number(res.headers.get("Retry-After"));
    throw new ApiError(res.status, wait > 0 ? wait : null);
  }

  return res.json();
}