import { ArrowUpDown } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { Category, SortOption } from '../types';

interface CategoryBarProps {
  selectedCategory: Category;
  onSelectCategory: (cat: Category) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  itemCount: number;
}

export function CategoryBar({
  selectedCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  itemCount,
}: CategoryBarProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 py-2">
      {/* iOS Segmented Pill Scroller */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1 rounded-2xl bg-[var(--ios-fill-secondary)] border border-[var(--ios-separator)]">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`px-3.5 py-2 rounded-xl text-[13px] font-medium whitespace-nowrap ios-spring ios-press cursor-pointer ${
                active
                  ? 'bg-[var(--ios-surface)] text-[var(--ios-label)] shadow-sm'
                  : 'text-[var(--ios-label-secondary)] hover:text-[var(--ios-label)]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Count & Sort */}
      <div className="flex items-center justify-between lg:justify-end gap-3 px-1">
        <span className="text-xs font-medium text-[var(--ios-label-tertiary)] tabular-nums">
          {itemCount} {itemCount === 1 ? 'piece' : 'pieces'}
        </span>

        <div className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--ios-surface)] border border-[var(--ios-separator)] shadow-2xs">
          <ArrowUpDown className="w-3.5 h-3.5 text-[var(--ios-label-tertiary)]" />
          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="bg-transparent text-xs font-medium text-[var(--ios-label)] focus:outline-none cursor-pointer pr-1"
          >
            <option value="featured" className="bg-[var(--ios-surface)]">
              Curated First
            </option>
            <option value="price-asc" className="bg-[var(--ios-surface)]">
              Price: Low to High
            </option>
            <option value="price-desc" className="bg-[var(--ios-surface)]">
              Price: High to Low
            </option>
            <option value="rating" className="bg-[var(--ios-surface)]">
              Highest Rated
            </option>
          </select>
        </div>
      </div>
    </div>
  );
}
