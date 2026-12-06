import { Check, Heart, MapPin, ShieldCheck, Star, Truck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Product, ProductColor } from '../types';
import { formatPKR } from '../utils/format';

interface ProductSheetProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, size: string, color: ProductColor, qty: number) => void;
}

export function ProductSheet({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: ProductSheetProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] ?? 'Standard');
      setSelectedColor(product.colors[0] ?? { name: 'Default', hex: '#DDD' });
      setQty(1);
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product || !selectedColor) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-sm p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] bg-[var(--ios-surface)] border border-[var(--ios-separator)] shadow-[var(--ios-shadow-lg)] animate-sheet-up"
      >
        {/* Mobile iOS Drag Handle */}
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-[var(--ios-label-tertiary)]/40" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Image */}
          <div className="relative bg-[#F5F5F7] dark:bg-[#252528] aspect-square md:aspect-auto md:min-h-[420px]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="md:hidden absolute top-3 right-3 w-9 h-9 rounded-full ios-glass flex items-center justify-center text-[var(--ios-label)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="absolute bottom-3 left-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ios-glass text-[var(--ios-label)]">
                <MapPin className="w-3 h-3 text-[var(--ios-accent)]" />
                Crafted in {product.originCity}
              </span>
            </div>
          </div>

          {/* Right Details */}
          <div className="p-5 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--ios-label-tertiary)]">
                    <span>{product.category}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 text-[var(--ios-label-secondary)] tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#FF9F0A] text-[#FF9F0A]" />
                      {product.rating} ({product.reviewCount})
                    </span>
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--ios-label)] mt-1">
                    {product.name}
                  </h2>
                  <p className="font-urdu text-xs text-[var(--ios-label-secondary)]" dir="rtl">
                    {product.urduTag}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className="w-9 h-9 rounded-full bg-[var(--ios-fill)] flex items-center justify-center ios-press cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isWishlisted
                          ? 'fill-[var(--ios-red)] text-[var(--ios-red)]'
                          : 'text-[var(--ios-label)]'
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close modal"
                    className="hidden md:flex w-9 h-9 rounded-full bg-[var(--ios-fill)] items-center justify-center text-[var(--ios-label)] ios-press cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl font-bold text-[var(--ios-label)] tabular-nums">
                  {formatPKR(product.pricePkr)}
                </span>
                {product.compareAtPkr && (
                  <span className="text-sm text-[var(--ios-label-tertiary)] line-through tabular-nums">
                    {formatPKR(product.compareAtPkr)}
                  </span>
                )}
                {product.codEligible && (
                  <span className="ml-auto inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--ios-accent-soft)] text-[var(--ios-accent)]">
                    <ShieldCheck className="w-3 h-3" />
                    COD Ready
                  </span>
                )}
              </div>

              <p className="text-[13px] leading-relaxed text-[var(--ios-label-secondary)]">
                {product.description}
              </p>

              {/* Color Picker */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--ios-label)]">Finish / Shade</span>
                  <span className="text-[var(--ios-label-secondary)]">{selectedColor.name}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((c) => {
                    const active = c.name === selectedColor.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c)}
                        aria-label={c.name}
                        className={`w-8 h-8 rounded-full border-2 ios-spring cursor-pointer flex items-center justify-center ${
                          active
                            ? 'border-[var(--ios-accent)] scale-110 shadow-sm'
                            : 'border-black/10 dark:border-white/15'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Size Picker */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[var(--ios-label)] block">
                  Select Size / Variant
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = size === selectedSize;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ios-spring ios-press cursor-pointer ${
                          active
                            ? 'bg-[var(--ios-label)] text-[var(--ios-surface)] border-transparent'
                            : 'bg-[var(--ios-surface-secondary)] text-[var(--ios-label)] border-[var(--ios-separator)] hover:border-[var(--ios-label-tertiary)]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Highlights */}
              <ul className="space-y-1.5 pt-1">
                {product.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-[var(--ios-label-secondary)]"
                  >
                    <Check className="w-3.5 h-3.5 text-[var(--ios-accent)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[var(--ios-separator)] space-y-3">
              <div className="flex items-center justify-between text-xs text-[var(--ios-label-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[var(--ios-accent)]" />
                  TCS / Leopards Dispatch ({product.deliveryDays})
                </span>
                <span>7-Day Exchange</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-full bg-[var(--ios-fill)] p-1">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold hover:bg-[var(--ios-surface)] ios-spring cursor-pointer"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(10, q + 1))}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold hover:bg-[var(--ios-surface)] ios-spring cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, selectedSize, selectedColor, qty);
                    onClose();
                  }}
                  className="flex-1 h-11 rounded-full bg-[var(--ios-accent)] hover:bg-[var(--ios-accent-hover)] text-white text-sm font-semibold shadow-sm ios-spring ios-press cursor-pointer tabular-nums"
                >
                  Add to Bag — {formatPKR(product.pricePkr * qty)}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
