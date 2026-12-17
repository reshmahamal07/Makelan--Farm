import { Link } from 'react-router-dom';
import type { Product } from '../types';

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  const hasPrice =
    product.price !== null &&
    product.price !== undefined &&
    Number.isFinite(Number(product.price));

  const formattedPrice = hasPrice
    ? Number(product.price).toLocaleString('fi-FI', {
        style: 'currency',
        currency: 'EUR',
      })
    : null;

  return (
    <article className="product-card">
      <Link to={`/item/${encodeURIComponent(product.name || 'Unnamed product')}`}>
        <h3>{product.name || 'Unnamed product'}</h3>
      </Link>

      {product.image && (
        <img
          src={product.image}
          alt={product.name || 'Product image'}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = 'none';
          }}
        />
      )}

      {product.category && <p>Category: {product.category}</p>}

      <p>
        {formattedPrice !== null
          ? `${formattedPrice}${product.unit ? ` / ${product.unit}` : ''}`
          : 'Ask at the counter'}
      </p>

      {product.from_farm && <p>Farm: {product.from_farm}</p>}

      {product.in_season === true && <p>In season</p>}

      {product.stock_low === true && <p>Limited stock</p>}

      {product.labels?.map((label, index) => (
        <p key={`${label}-${index}`}>{label}</p>
      ))}
    </article>
  );
}

export default ProductCard;
