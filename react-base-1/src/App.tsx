import { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { useInfiniteQuery } from '@tanstack/react-query';
import type { Product } from './types';
import { fetchProducts } from './api';
import ProductCard from './components/ProductCard';
import ItemDetail from './ItemDetail';
import NotFound from './NotFound';

function Listing() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['products'],
    queryFn: ({ pageParam }: { pageParam: string | undefined }) =>
      fetchProducts(pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage: { nextCursor: string | null }) =>
      lastPage.nextCursor ?? undefined,
    staleTime: 5 * 60 * 1000,
  });

  const products: Product[] = data?.pages.flatMap((p) => p.items) ?? [];

  const categories = [
    'all',
    ...new Set(products.map((p) => p.category).filter(Boolean)),
  ] as string[];

  const visibleProducts = products.filter((p) => {
    const matchesCategory = filter === 'all' || p.category === filter;
    const matchesSearch =
      search.trim() === '' ||
      (p.name || '').toLowerCase().includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main>
      <header>
        <h1>Mäkelän Farm Shop</h1>
        <p>Discover our selection of fresh produce and farm products.</p>
      </header>

      <section>
        <h2>Our Products</h2>

        <label>
          Search products
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name..."
          />
        </label>

        <div className="filters">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={filter === cat ? 'active' : ''}
            >
              {cat}
            </button>
          ))}
        </div>

        {isLoading && <p>Loading products...</p>}

        {isError && (
          <p role="alert">
            Products could not be loaded. Please try again.
            {error instanceof Error ? ` (${error.message})` : ''}
          </p>
        )}

        {!isLoading && !isError && visibleProducts.length === 0 && (
          <p>No products are currently available.</p>
        )}

        {!isLoading && !isError && visibleProducts.length > 0 && (
          <>
            <div className="product-list">
              {visibleProducts.map((product, index) => (
                <ProductCard
                  key={`${product.name}-${index}`}
                  product={product}
                />
              ))}
            </div>

            {hasNextPage && (
              <button
                type="button"
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
              >
                {isFetchingNextPage ? 'Loading more...' : 'Show more'}
              </button>
            )}
          </>
        )}
      </section>

      <footer>
        <p>Mäkelän Farm Shop</p>
      </footer>
    </main>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Listing />} />
        <Route path="/item/:name" element={<ItemDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
