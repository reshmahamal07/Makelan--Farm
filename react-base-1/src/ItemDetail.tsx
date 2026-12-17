import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Product } from './types';
import { fetchProducts } from './api';

function ItemDetail() {
  const { name } = useParams<{ name: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchProducts();
        const decodedName = decodeURIComponent(name || '');
        const found = data.find(
          (p) => (p.name || '').toLowerCase() === decodedName.toLowerCase()
        );
        setProduct(found ?? null);
      } catch {
        setError('Product could not be loaded.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [name]);

  return (
    <main>
      <p>
        <Link to="/">← Back to all products</Link>
      </p>

      {loading && <p>Loading product...</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && !product && (
        <p>Product not found.</p>
      )}

      {!loading && !error && product && (
        <article className="product-card">
          <h1>{product.name}</h1>
          {product.image && (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
            />
          )}
          {product.category && <p>Category: {product.category}</p>}
          {product.price !== null && product.price !== undefined && (
            <p>
              {Number(product.price).toLocaleString('fi-FI', {
                style: 'currency',
                currency: 'EUR',
              })}
              {product.unit ? ` / ${product.unit}` : ''}
            </p>
          )}
          {product.from_farm && <p>Farm: {product.from_farm}</p>}
          {product.in_season === true && <p>In season</p>}
          {product.stock_low === true && <p>Limited stock</p>}
          {product.labels?.map((label, index) => (
            <p key={`${label}-${index}`}>{label}</p>
          ))}
        </article>
      )}
    </main>
  );
}

export default ItemDetail;
