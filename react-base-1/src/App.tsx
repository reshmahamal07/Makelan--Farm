import { useEffect, useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import type { Product } from './types';
import { fetchProducts } from './api';
import ProductCard from './components/ProductCard';
import ItemDetail from './ItemDetail';
import NotFound from './NotFound';

function Listing() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch {
        setError('Products could not be loaded. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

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

        {loading && <p>Loading products...</p>}

        {error && <p role="alert">{error}</p>}

        {!loading && !error && visibleProducts.length === 0 && (
          <p>No products are currently available.</p>
        )}

        {!loading && !error && visibleProducts.length > 0 && (
          <div className="product-list">
            {visibleProducts.map((product, index) => (
              <ProductCard
                key={`${product.name}-${index}`}
                product={product}
              />
            ))}
          </div>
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
