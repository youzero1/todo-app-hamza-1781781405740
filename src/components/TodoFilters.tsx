import clsx from 'clsx';
import type { Filter } from '@/types';

type TodoFiltersProps = {
  filter: Filter;
  onFilterChange: (f: Filter) => void;
  remaining: number;
  completedCount: number;
  onClearCompleted: () => void;
};

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function TodoFilters({
  filter,
  onFilterChange,
  remaining,
  completedCount,
  onClearCompleted,
}: TodoFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <span className="text-slate-600">
        <strong className="text-slate-800">{remaining}</strong>{' '}
        {remaining === 1 ? 'item' : 'items'} left
      </span>

      <div className="flex items-center gap-1 bg-white rounded-lg p-1 border border-slate-200">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={clsx(
              'px-3 py-1 rounded-md transition-colors',
              filter === f.value
                ? 'bg-brand text-white'
                : 'text-slate-600 hover:text-slate-900'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <button
        onClick={onClearCompleted}
        disabled={completedCount === 0}
        className={clsx(
          'px-3 py-1 rounded-md transition-colors',
          completedCount > 0
            ? 'text-slate-600 hover:text-red-600 hover:bg-red-50'
            : 'text-slate-300 cursor-not-allowed'
        )}
      >
        Clear completed
      </button>
    </div>
  );
}
