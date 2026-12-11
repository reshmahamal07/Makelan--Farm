// The order so far, with a total.

import type { Item } from '../types';
import { formatPrice } from '../format';

type OrderPageProps = {
  order: Item[];
  onRemove: (index: number) => void;
};

export default function OrderPage({ order, onRemove }: OrderPageProps) {
  // Calculated from the order on every render, never stored.
  const total = order.reduce((sum, item) => sum + (item.price ?? 0), 0);
  const askCount = order.filter((item) => item.price === null).length;

  return (
    <>
      <h1>Your order</h1>
      {order.length === 0 ? (
        <p>Nothing yet. Add something from the menu.</p>
      ) : (
        <>
          <ul className="order">
            {order.map((item, index) => (
              // The same item can be in the order twice, so the index is part of the key.
              <li key={`${item.id}-${index}`}>
                <span>{item.name}</span>
                <span>{formatPrice(item.price)}</span>
                <button type="button" onClick={() => onRemove(index)}>
                  Remove<span className="visually-hidden">: {item.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="total">Total {formatPrice(total)}</p>
          {askCount > 0 && <p className="status">Plus {askCount} item(s) priced at the counter.</p>}
        </>
      )}
      <p className="status">This is a demo: ordering happens at the counter.</p>
    </>
  );
}
