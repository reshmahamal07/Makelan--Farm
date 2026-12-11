// The menu view: filter buttons, search box and the cards.

import { useState } from 'react';
import type { Filter, Item } from '../types';
import FilterBar from '../components/FilterBar';
import Search from '../components/Search';
import MenuList from '../components/MenuList';
import { useMenu } from '../useMenu';

type MenuPageProps = {
  onAdd: (item: Item) => void;
};

export default function MenuPage({ onAdd }: MenuPageProps) {
  // STEP 6: pull failureCount and refetch out of the hook
  const { data: items, isPending, isError, failureCount, refetch } = useMenu();
  
  const [filter, setFilter] = useState<Filter>('all');
  const [text, setText] = useState('');

  if (isPending) {
    return (
      <p className="status">
        {failureCount > 0 
          ? `Busy. Trying again (${failureCount}/3)…` 
          : "Loading the menu…"}
      </p>
    );
  }

  if (isError) {
    return (
      <div className="status is-error">
        <p>The menu could not be loaded.</p>
        <button type="button" onClick={() => refetch()}>Try again</button>
      </div>
    );
  }

  // Calculated, not stored: it follows from items, filter and text.
  const query = text.trim().toLowerCase();
  const shown = items.filter(
    (i) =>
      (filter === 'all' || i.diets.includes(filter)) &&
      i.name.toLowerCase().includes(query),
  );

  return (
    <>
      <h1>Today’s menu</h1>
      <FilterBar current={filter} onPick={setFilter} />
      <Search text={text} onText={setText} />
      <MenuList items={shown} onAdd={onAdd} />
      <p role="status">Showing {shown.length} of {items.length}.</p>
    </>
  );
}