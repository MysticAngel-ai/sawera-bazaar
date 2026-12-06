import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import { useState } from 'react';
import { FREE_SHIPPING_THRESHOLD, PROMO_CODES, STANDARD_SHIPPING_PKR } from '../data/products';
import { CartItem } from '../types';
import { formatPKR } from '../utils/format';

interface CartSheetProps {
  open: boolean;
  items: CartItem[];
  promoCode: string;
  onApplyPromo: (code: string) => void;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCheckout: () => void;
}

export function CartSheet({
  open,
  items,
  promoCode,
  onApplyPromo,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CartSheetProps) {
  const [promoInput, setPromoInput] = useState(promoCode);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.pricePkr * item.quantity, 0);
  const promoObj = promoCode ? PROMO_CODES[promoCode.toUpperCase()] : undefined;
  const discount =
    promoObj && subtotal >= promoObj.minOrder
      ? promoObj.type === 'percent'
        ? Math.round((subtotal * promoObj.value) / 100)
        : promoObj.value
      : 0;
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_PKR;
  const total = Math.max(0, subtotal - discount + shipping);
  const freeRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md h-full bg-[var(--ios-bg)] sm:border-l border-[var(--ios-separator)] shadow-[var(--ios-shadow-lg)] flex flex-col animate-sheet-up"
      >
        {/* Header */}
        <div className="px-5 py-4 ios-glass-strong border-b border-[var(--ios-separator)] flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[var(--ios-label)]">
              Your Bag
            </h2>
            <p className="text-xs text-[var(--ios-label-tertiary)] tabular-nums">
              {items.reduce((s, i) => s + i.quantity, 0)} items · PKR Checkout
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-9 h-9 rounded-full bg-[var(--ios-fill)] flex items-center justify-center text-[var(--ios-label)] ios-press cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {items.length > 0 && (
          <div className="px-5 py-3 bg-[var(--ios-surface)] border-b border-[var(--ios-separator)] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--ios-label)]">
                <Truck className="w-3.5 h-3.5 text-[var(--ios-accent)]" />
                {freeRemaining === 0 ? (
                  <span className="text-[var(--ios-accent)] font-semibold">
                    Free TCS Nationwide Delivery Unlocked
                  </span>
                ) : (
                  <span>
                    Add <strong className="tabular-nums">{formatPKR(freeRemaining)}</strong> for Free Delivery
                  </span>
                )}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[var(--ios-fill)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--ios-accent)] ios-spring"
                style={{ width: `${freeProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6 py-12">
              <div className="w-16 h-16 rounded-[20px] bg-[var(--ios-surface)] border border-[var(--ios-separator)] flex items-center justify-center mb-4 shadow-sm">
                <ShoppingBag className="w-7 h-7 text-[var(--ios-label-tertiary)]" />
              </div>
              <h3 className="font-display font-semibold text-base text-[var(--ios-label)]">
                Your bag is empty
              </h3>
              <p className="text-xs text-[var(--ios-label-secondary)] mt-1 max-w-xs">
                Explore curated Pakistani lawn, Boski, leather craft, and artisanal fragrances.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 h-10 px-5 rounded-full bg-[var(--ios-accent)] text-white text-xs font-semibold ios-press cursor-pointer"
              >
                Browse Store
              </button>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div
                  key={item.key}
                  className="p-3 rounded-[20px] bg-[var(--ios-surface)] border border-[var(--ios-separator)] flex gap-3.5 shadow-2xs"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 rounded-2xl object-cover bg-[#F5F5F7] shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="text-[13px] font-semibold text-[var(--ios-label)] truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-[11px] text-[var(--ios-label-secondary)] mt-0.5">
                          {item.size} · {item.color.name}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label="Remove item"
                        className="text-[var(--ios-label-tertiary)] hover:text-[var(--ios-red)] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm font-bold text-[var(--ios-label)] tabular-nums">
                        {formatPKR(item.product.pricePkr * item.quantity)}
                      </span>

                      <div className="flex items-center gap-1 rounded-full bg-[var(--ios-fill)] p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[var(--ios-surface)] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[var(--ios-surface)] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code Box */}
              <div className="p-3.5 rounded-[20px] bg-[var(--ios-surface)] border border-[var(--ios-separator)] space-y-2.5">
                <div className="flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-[var(--ios-accent)]" />
                  <span className="text-xs font-semibold text-[var(--ios-label)]">
                    Promo Code
                  </span>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    onApplyPromo(promoInput.trim().toUpperCase());
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter SAWERA10 or PAK14"
                    className="flex-1 h-9 px-3 rounded-xl bg-[var(--ios-fill-secondary)] text-xs font-medium text-[var(--ios-label)] placeholder:text-[var(--ios-label-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--ios-accent)]/35 uppercase"
                  />
                  <button
                    type="submit"
                    className="h-9 px-3.5 rounded-xl bg-[var(--ios-label)] text-[var(--ios-surface)] text-xs font-semibold ios-press cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(PROMO_CODES).map(([code, meta]) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        setPromoInput(code);
                        onApplyPromo(code);
                      }}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border cursor-pointer ios-spring ${
                        promoCode.toUpperCase() === code
                          ? 'bg-[var(--ios-accent-soft)] border-[var(--ios-accent)] text-[var(--ios-accent)]'
                          : 'bg-[var(--ios-surface-secondary)] border-[var(--ios-separator)] text-[var(--ios-label-secondary)]'
                      }`}
                    >
                      {code} · {meta.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Summary Footer */}
        {items.length > 0 && (
          <div className="p-5 ios-glass-strong border-t border-[var(--ios-separator)] space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[var(--ios-label-secondary)]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium">{formatPKR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[var(--ios-accent)] font-medium">
                  <span>Promo ({promoCode.toUpperCase()})</span>
                  <span className="tabular-nums">−{formatPKR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--ios-label-secondary)]">
                <span>Nationwide Delivery</span>
                <span className="tabular-nums font-medium">
                  {shipping === 0 ? 'FREE' : formatPKR(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[var(--ios-label)] pt-2 border-t border-[var(--ios-separator)]">
                <span>Total</span>
                <span className="tabular-nums">{formatPKR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="w-full h-12 rounded-full bg-[var(--ios-accent)] hover:bg-[var(--ios-accent-hover)] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm ios-spring ios-press cursor-pointer"
            >
              <span>Continue to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
