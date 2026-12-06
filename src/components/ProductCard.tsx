import { Heart, MapPin, Plus, Star } from 'lucide-react';
import { Product } from '../types';
import { formatPKR } from '../utils/format';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onSelect,
  onQuickAdd,
}: ProductCardProps) {
  const discountPct = product.compareAtPkr
    ? Math.round(((product.compareAtPkr - product.pricePkr) / product.compareAtPkr) * 100)
    : 0;

  return (
    <article className="group ios-card overflow-hidden flex flex-col ios-spring hover:-translate-y-0.5 hover:shadow-[var(--ios-shadow-lg)]">
      {/* Studio Image Area */}
      <div
        onClick={() => onSelect(product)}
        className="relative aspect-square bg-[#F5F5F7] dark:bg-[#252528] overflow-hidden cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-[1.04] ios-spring"
        />

        {/* Top Badges */}
        <div className="absolute top-3 inset-x-3 flex items-start justify-between gap-2 pointer-events-none">
          <div className="flex flex-wrap gap-1.5">
            {product.badge && (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold ios-glass text-[var(--ios-label)] border border-black/5 dark:border-white/10 shadow-2xs">
                {product.badge}
              </span>
            )}
            {discountPct > 0 && (
              <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-[var(--ios-accent)] text-white shadow-2xs tabular-nums">
                -{discountPct}%
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            aria-label={isWishlisted ? 'Remove from saved' : 'Save item'}
            className="pointer-events-auto w-8 h-8 rounded-full ios-glass border border-black/5 dark:border-white/10 flex items-center justify-center ios-spring ios-press cursor-pointer shadow-2xs"
          >
            <Heart
              className={`w-4 h-4 ios-spring ${
                isWishlisted
                  ? 'fill-[var(--ios-red)] text-[var(--ios-red)] scale-110'
                  : 'text-[var(--ios-label)]'
              }`}
            />
          </button>
        </div>

        {/* Bottom Origin Chip */}
        <div className="absolute bottom-3 left-3 pointer-events-none">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-medium ios-glass text-[var(--ios-label)] border border-black/5 dark:border-white/10">
            <MapPin className="w-2.5 h-2.5 text-[var(--ios-accent)]" />
            {product.originCity}
          </span>
        </div>
      </div>

      {/* Info Body */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div
          onClick={() => onSelect(product)}
          className="cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-[var(--ios-label-tertiary)]">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--ios-label-secondary)] tabular-nums">
              <Star className="w-3 h-3 fill-[#FF9F0A] text-[#FF9F0A]" />
              {product.rating.toFixed(1)}
              <span className="text-[var(--ios-label-tertiary)] font-normal">
                ({product.reviewCount})
              </span>
            </span>
          </div>

          <h3 className="font-display font-semibold text-[15px] leading-snug text-[var(--ios-label)] line-clamp-1">
            {product.name}
          </h3>
          <p className="font-urdu text-[11px] text-[var(--ios-label-tertiary)]" dir="rtl">
            {product.urduTag}
          </p>
        </div>

        {/* Color Dots + Price + Quick Add */}
        <div className="flex items-end justify-between gap-2 pt-1 border-t border-[var(--ios-separator)]">
          <div>
            <div className="flex items-center gap-1 mb-1.5">
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="w-3 h-3 rounded-full border border-black/15 dark:border-white/20"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[15px] font-bold text-[var(--ios-label)] tabular-nums">
                {formatPKR(product.pricePkr)}
              </span>
              {product.compareAtPkr && (
                <span className="text-[11px] text-[var(--ios-label-tertiary)] line-through tabular-nums">
                  {formatPKR(product.compareAtPkr)}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            className="h-9 px-3.5 rounded-full bg-[var(--ios-fill)] hover:bg-[var(--ios-accent)] text-[var(--ios-label)] hover:text-white text-xs font-semibold inline-flex items-center gap-1 ios-spring ios-press cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
