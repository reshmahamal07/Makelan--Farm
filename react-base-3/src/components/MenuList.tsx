// The list of cards.

import type { Item } from '../types';
import MenuItem from './MenuItem';

type MenuListProps = {
  items: Item[];
  onAdd: (item: Item) => void;
};

export default function MenuList({ items, onAdd }: MenuListProps) {
  if (items.length === 0) {
    return <p>Nothing on the menu matches.</p>;
  }
  return (
    <ul className="cards">
      {items.map((item) => (
        <MenuItem key={item.id} item={item} onAdd={onAdd} />
      ))}
    </ul>
  );
}
