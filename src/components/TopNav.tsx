import { Heart, Moon, Package, Search, ShoppingBag, Sun, X } from 'lucide-react';
import { TabView } from '../types';

interface TopNavProps {
  search: string;
  onSearchChange: (val: string) => void;
  activeTab: TabView;
  onTabChange: (tab: TabView) => void;
  cartCount: number;
  wishlistCount: number;
  ordersCount: number;
  onOpenCart: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

export function TopNav({
  search,
  onSearchChange,
  activeTab,
  onTabChange,
  cartCount,
  wishlistCount,
  ordersCount,
  onOpenCart,
  darkMode,
  onToggleDark,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 ios-glass border-b border-[var(--ios-separator)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onTabChange('shop')}
          className="flex items-center gap-2.5 text-left group ios-press cursor-pointer"
        >
          <div className="w-9 h-9 rounded-[12px] bg-[var(--ios-accent)] text-white flex items-center justify-center shadow-sm font-display font-bold text-base tracking-tight">
            S
          </div>
          <div className="leading-none">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-[17px] tracking-tight">
                Sawera
              </span>
              <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-[var(--ios-accent-soft)] text-[var(--ios-accent)]">
                PK
              </span>
            </div>
            <p className="text-[11px] text-[var(--ios-label-tertiary)] mt-0.5">
              Curated Pakistani Craft
            </p>
          </div>
        </button>

        {/* Desktop Nav Pills */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-[var(--ios-fill-secondary)] border border-[var(--ios-separator)]">
          {(
            [
              { id: 'shop', label: 'Store' },
              { id: 'saved', label: `Saved${wishlistCount ? ` (${wishlistCount})` : ''}` },
              { id: 'orders', label: `Orders${ordersCount ? ` (${ordersCount})` : ''}` },
              { id: 'about', label: 'Studio' },
            ] as { id: TabView; label: string }[]
          ).map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium ios-spring cursor-pointer ${
                  active
                    ? 'bg-[var(--ios-surface)] text-[var(--ios-label)] shadow-sm'
                    : 'text-[var(--ios-label-secondary)] hover:text-[var(--ios-label)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* iOS Search + Actions */}
        <div className="flex items-center gap-2 flex-1 md:flex-initial justify-end max-w-md">
          <div className="relative flex-1 sm:w-56 md:w-64">
            <Search className="w-3.5 h-3.5 text-[var(--ios-label-tertiary)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activeTab !== 'shop') onTabChange('shop');
              }}
              placeholder="Search lawn, boski, oud..."
              className="w-full h-9 pl-8.5 pr-8 rounded-full bg-[var(--ios-fill)] text-[13px] text-[var(--ios-label)] placeholder:text-[var(--ios-label-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--ios-accent)]/35 ios-spring"
            />
            {search && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[var(--ios-label-tertiary)] text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-2.5 h-2.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-full bg-[var(--ios-fill)] hover:bg-[var(--ios-fill-secondary)] flex items-center justify-center text-[var(--ios-label)] ios-spring ios-press cursor-pointer shrink-0"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#FFD60A]" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => onTabChange('saved')}
            aria-label="Saved items"
            className="hidden sm:flex md:hidden relative w-9 h-9 rounded-full bg-[var(--ios-fill)] items-center justify-center text-[var(--ios-label)] ios-press cursor-pointer shrink-0"
          >
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[var(--ios-red)] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onTabChange('orders')}
            aria-label="Orders"
            className="hidden sm:flex md:hidden relative w-9 h-9 rounded-full bg-[var(--ios-fill)] items-center justify-center text-[var(--ios-label)] ios-press cursor-pointer shrink-0"
          >
            <Package className="w-4 h-4" />
            {ordersCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[var(--ios-accent)] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {ordersCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative h-9 px-3.5 rounded-full bg-[var(--ios-label)] text-[var(--ios-surface)] flex items-center gap-2 text-xs font-semibold ios-spring ios-press cursor-pointer shrink-0 shadow-sm"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Bag</span>
            <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--ios-accent)] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
