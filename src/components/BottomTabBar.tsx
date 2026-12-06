import { Heart, Home, Package, ShoppingBag, Sparkles } from 'lucide-react';
import { TabView } from '../types';

interface BottomTabBarProps {
  activeTab: TabView;
  onTabChange: (tab: TabView) => void;
  cartCount: number;
  wishlistCount: number;
  ordersCount: number;
  onOpenCart: () => void;
}

export function BottomTabBar({
  activeTab,
  onTabChange,
  cartCount,
  wishlistCount,
  ordersCount,
  onOpenCart,
}: BottomTabBarProps) {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-3 mb-3 rounded-[24px] ios-glass-strong border border-[var(--ios-separator)] shadow-[var(--ios-shadow-lg)] px-2 py-1.5 grid grid-cols-5 items-center">
        <button
          type="button"
          onClick={() => onTabChange('shop')}
          className={`flex flex-col items-center justify-center py-1.5 rounded-2xl ios-spring cursor-pointer ${
            activeTab === 'shop'
              ? 'text-[var(--ios-accent)]'
              : 'text-[var(--ios-label-tertiary)]'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Store</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange('saved')}
          className={`relative flex flex-col items-center justify-center py-1.5 rounded-2xl ios-spring cursor-pointer ${
            activeTab === 'saved'
              ? 'text-[var(--ios-accent)]'
              : 'text-[var(--ios-label-tertiary)]'
          }`}
        >
          <div className="relative">
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[var(--ios-red)] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-semibold mt-0.5">Saved</span>
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center py-1.5 rounded-2xl text-[var(--ios-label)] ios-press cursor-pointer"
        >
          <div className="relative w-9 h-7 rounded-full bg-[var(--ios-accent)] text-white flex items-center justify-center shadow-sm">
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#1C1C1E] dark:bg-white text-white dark:text-[#1C1C1E] text-[9px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-semibold mt-0.5 text-[var(--ios-accent)]">
            Bag
          </span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange('orders')}
          className={`relative flex flex-col items-center justify-center py-1.5 rounded-2xl ios-spring cursor-pointer ${
            activeTab === 'orders'
              ? 'text-[var(--ios-accent)]'
              : 'text-[var(--ios-label-tertiary)]'
          }`}
        >
          <div className="relative">
            <Package className="w-5 h-5" />
            {ordersCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[var(--ios-accent)] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                {ordersCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-semibold mt-0.5">Orders</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange('about')}
          className={`flex flex-col items-center justify-center py-1.5 rounded-2xl ios-spring cursor-pointer ${
            activeTab === 'about'
              ? 'text-[var(--ios-accent)]'
              : 'text-[var(--ios-label-tertiary)]'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Studio</span>
        </button>
      </div>
    </div>
  );
}
