import { useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchProducts } from './api';
import './App.css';

export default function App() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const {
    data,
    isPending,
    isError,
    failureCount,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey: ['products'],
    queryFn: ({ pageParam }) => fetchProducts(pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.next ?? null,
  });

  const allProducts = data?.pages.flatMap((page) => page.items || []) ?? [];

  const filteredProducts = allProducts.filter((p: any) => {
    // 1. Check Filter Category
    let matchesFilter = true;
    if (activeFilter !== 'all') {
      if (activeFilter === 'fresh' && !p.in_season) matchesFilter = false;
      else if (activeFilter === 'farm' && !p.from_farm) matchesFilter = false;
      else if (activeFilter === 'offers' && !p.stock_low) matchesFilter = false;
    }

    // 2. Check Search Text
    let matchesSearch = true;
    if (search) {
      const text = search.toLowerCase();
      matchesSearch = 
        (p.name || '').toLowerCase().includes(text) ||
        (p.category || '').toLowerCase().includes(text) ||
        (p.labels || []).some((l: string) => l.toLowerCase().includes(text));
    }

    return matchesFilter && matchesSearch;
  });

  return (
    <>
      <header>
        <h1>Mäkelän Farm Shop</h1>
        <p>Discover our selection of fresh produce and local goods.</p>
      </header>

      <main>
        <div className="hero">
          <h2>Welcome to Mäkelän Farm</h2>
          <p>Fresh from the farm to your table.</p>
        </div>

        <section>
          <h2>Our Products</h2>
          
          <div className="filter-buttons">
            <button aria-pressed={activeFilter === 'all'} onClick={() => setActiveFilter('all')}>All</button>
            <button aria-pressed={activeFilter === 'fresh'} onClick={() => setActiveFilter('fresh')}>In Season</button>
            <button aria-pressed={activeFilter === 'farm'} onClick={() => setActiveFilter('farm')}>From Farm</button>
            <button aria-pressed={activeFilter === 'offers'} onClick={() => setActiveFilter('offers')}>Offers</button>
          </div>

          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: '0.5rem', width: '100%', maxWidth: '300px', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #ccc' }}
          />

          <div id="product-status" role="status">
            {isPending && (
              <p>
                {failureCount > 0
                  ? `Busy. Trying again (${failureCount}/3)…`
                  : 'Loading products...'}
              </p>
            )}
            {isError && (
              <p className="error-message">
                Products could not be loaded. <button type="button" onClick={() => refetch()} style={{ marginLeft: '10px', padding: '5px 10px', cursor: 'pointer' }}>Try again</button>
              </p>
            )}
            {!isPending && !isError && (
              <p>Showing {filteredProducts.length} of {allProducts.length} products.</p>
            )}
          </div>

          <div className="product-list">
            {filteredProducts.map((product: any) => (
              <article key={product.id} className="product-card">
                {product.image && (
                  <img src={product.image} alt={product.name} loading="lazy" />
                )}
                <h3>{product.name || 'Unnamed product'}</h3>
                {product.category && <p>Category: {product.category}</p>}
                <p>
                  {product.price !== null && product.price !== undefined
                    ? `${Number(product.price).toLocaleString('fi-FI', {
                        style: 'currency',
                        currency: 'EUR',
                      })} ${product.unit ? `/ ${product.unit}` : ''}`
                    : 'Ask at the counter'}
                </p>
                {product.from_farm && <p>Farm: {product.from_farm}</p>}
                {product.in_season && <p>In season</p>}
                {product.stock_low && <p>Limited stock</p>}
                {Array.isArray(product.labels) && product.labels.map((label: string, idx: number) => (
                  <p key={idx}>{label}</p>
                ))}
              </article>
            ))}
          </div>

          {hasNextPage && (
            <button
              type="button"
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              style={{ marginTop: '2rem', padding: '0.8rem 1.5rem', background: '#245B55', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold' }}
            >
              {isFetchingNextPage ? 'Loading...' : 'Show more'}
            </button>
          )}
        </section>
      </main>

      <footer>
        <p>&copy; 2026 Mäkelän Farm Shop. All rights reserved.</p>
      </footer>
    </>
  );
}