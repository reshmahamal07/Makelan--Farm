// One item's own page: /item/bun, /item/soup …

import { Link, useParams } from 'react-router';
import type { Item } from '../types';
import { formatPrice, dietLabel } from '../format';
import NotFound from './NotFound';
import { useMenu } from '../useMenu';

type ItemPageProps = {
  onAdd: (item: Item) => void;
};

export default function ItemPage({ onAdd }: ItemPageProps) {
  // Hooks must come first!
  const { id } = useParams();
  const { data: items, isPending, isError } = useMenu();

  if (isPending) return <p className="status">Loading…</p>;
  if (isError) return <p className="status is-error">The menu could not be loaded.</p>;

  // String(): works whether the API's ids are strings or numbers.
  const item = items.find((i) => String(i.id) === id);
  if (!item) return <NotFound />;

  return (
    <article>
      <h1>{item.name}</h1>
      <p className="card__price">{formatPrice(item.price)}</p>
      {item.diets.length > 0 && <p>{item.diets.map(dietLabel).join(', ')}</p>}
      <p>
        <button type="button" onClick={() => onAdd(item)}>Add to order</button>
      </p>
      <p><Link to="/">Back to the menu</Link></p>
    </article>
  );
}