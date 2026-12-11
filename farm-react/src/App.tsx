import { useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchProducts } from './api';
import './App.css';

export default function App() {
  const [search, setSearch] = useState('');

  const {
    data,
    isPending,
    isError,
    failureCount,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch, // <-- Added this
  } = useInfiniteQuery({
    queryKey: ['products'],
    queryFn: ({ pageParam }) => fetchProducts(pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.next ?? null,
  });

  const allProducts = data?.pages.flatMap((page) => page.items || []) ?? [];

  const filteredProducts = allProducts.filter((p: any) => {
    if (!search) return true;
    const text = search.toLowerCase();
    return (
      (p.name || '').toLowerCase().includes(text) ||
      (p.category || '').toLowerCase().includes(text) ||
      (p.labels || []).some((l: string) => l.toLowerCase().includes(text))
    );
  });

  return (
    <div className="app">
      <header>
        <h1>Mäkelän Farm Shop</h1>
        <input
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      <main>
        {isPending && (
          <p className="status">
            {failureCount > 0
              ? `Busy. Trying again (${failureCount}/3)…`
              : 'Loading products...'}
          </p>
        )}

        {isError && (
          <div className="status error">
            <p>Products could not be loaded. Check your connection.</p>
            <button type="button" onClick={() => refetch()}>
              Try again
            </button>
          </div>
        )}

        <div className="product-list">
          {filteredProducts.map((product: any) => (
            <article key={product.id} className="product-card">
              {product.image && (
                <img src={product.image} alt={product.name} />
              )}
              <h2>{product.name || 'Unnamed product'}</h2>
              <p>
                {product.price !== null && product.price !== undefined
                  ? `${Number(product.price).toLocaleString('fi-FI', {
                      style: 'currency',
                      currency: 'EUR',
                    })} ${product.unit ? `/ ${product.unit}` : ''}`
                  : 'Ask at the counter'}
              </p>
              {product.in_season && <p>In season</p>}
              {product.stock_low && <p>Limited stock</p>}
            </article>
          ))}
        </div>

        {hasNextPage && (
          <button
            type="button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="load-more"
          >
            {isFetchingNextPage ? 'Loading...' : 'Show more'}
          </button>
        )}
      </main>
    </div>
  );
}