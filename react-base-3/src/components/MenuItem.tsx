// One card on the menu. The name links to the item's own page.

import { Link } from 'react-router';
import type { Item } from '../types';
import { formatPrice, dietLabel } from '../format';

type MenuItemProps = {
  item: Item;
  onAdd: (item: Item) => void;
};

export default function MenuItem({ item, onAdd }: MenuItemProps) {
  return (
    <li className="card">
      <div className="card__text">
        <h3 className="card__name">
          <Link to={`/item/${item.id}`}>{item.name}</Link>
        </h3>
        <p className={item.price === null ? 'card__price is-ask' : 'card__price'}>
          {formatPrice(item.price)}
        </p>
        {item.diets.length > 0 && (
          <p>
            {item.diets.map((diet) => (
              <span key={diet} className="badge">{dietLabel(diet)}</span>
            ))}
          </p>
        )}
      </div>
      <button type="button" className="card__add" onClick={() => onAdd(item)}>
        Add to order<span className="visually-hidden">: {item.name}</span>
      </button>
    </li>
  );
}
