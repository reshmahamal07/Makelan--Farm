// The filter buttons. No state here: App owns the filter, this only shows it and reports clicks.

import { FILTERS, type Filter } from '../types';
import { dietLabel } from '../format';

type FilterBarProps = {
  current: Filter;
  onPick: (filter: Filter) => void;
};

export default function FilterBar({ current, onPick }: FilterBarProps) {
  return (
    <div className="filters" role="group" aria-label="Show only">
      {FILTERS.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === current}
          onClick={() => onPick(option)}
        >
          {option === 'all' ? 'All' : dietLabel(option)}
        </button>
      ))}
    </div>
  );
}
