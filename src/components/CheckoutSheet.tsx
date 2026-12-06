import { Banknote, Building2, CheckCircle2, Lock, MapPin, Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import { FREE_SHIPPING_THRESHOLD, PAKISTANI_CITIES, PROMO_CODES, STANDARD_SHIPPING_PKR } from '../data/products';
import { CartItem, Order, PaymentMethod } from '../types';
import { formatPKR, isValidPakistaniPhone, normalizePhoneInput } from '../utils/format';

interface CheckoutSheetProps {
  open: boolean;
  items: CartItem[];
  promoCode: string;
  onClose: () => void;
  onOrderPlaced: (order: Order) => void;
}

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  title: string;
  subtitle: string;
  icon: typeof Banknote;
}[] = [
  {
    id: 'cod',
    title: 'Cash on Delivery (COD)',
    subtitle: 'Pay cash at doorstep via TCS / Leopards rider',
    icon: Banknote,
  },
  {
    id: 'jazzcash',
    title: 'JazzCash Mobile Wallet',
    subtitle: 'Instant MPIN prompt on your 03XX number',
    icon: Smartphone,
  },
  {
    id: 'easypaisa',
    title: 'Easypaisa Account',
    subtitle: 'Zero-fee instant confirmation',
    icon: Smartphone,
  },
  {
    id: 'bank',
    title: 'Raast / Bank IBFT',
    subtitle: 'Meezan, HBL, SadaPay & NayaPay supported',
    icon: Building2,
  },
];

export function CheckoutSheet({
  open,
  items,
  promoCode,
  onClose,
  onOrderPlaced,
}: CheckoutSheetProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(PAKISTANI_CITIES[0].name);
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [error, setError] = useState('');

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.pricePkr * item.quantity, 0);
  const promoObj = promoCode ? PROMO_CODES[promoCode.toUpperCase()] : undefined;
  const discount =
    promoObj && subtotal >= promoObj.minOrder
      ? promoObj.type === 'percent'
        ? Math.round((subtotal * promoObj.value) / 100)
        : promoObj.value
      : 0;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_PKR;
  const total = Math.max(0, subtotal - discount + shipping);
  const cityMeta = PAKISTANI_CITIES.find((c) => c.name === city) ?? PAKISTANI_CITIES[0];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || fullName.trim().length < 3) {
      setError('Please enter your full name.');
      return;
    }
    if (!isValidPakistaniPhone(phone)) {
      setError('Please enter a valid Pakistani mobile number (e.g. 0300-1234567).');
      return;
    }
    if (!address.trim() || address.trim().length < 8) {
      setError('Please enter your complete house, street, and sector/block address.');
      return;
    }

    setError('');
    const orderNumber = `SW-PK-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: Order = {
      id: orderNumber,
      createdAt: new Date().toISOString(),
      items: items.map((i) => ({ ...i })),
      subtotalPkr: subtotal,
      discountPkr: discount,
      shippingPkr: shipping,
      totalPkr: total,
      paymentMethod,
      customer: {
        fullName: fullName.trim(),
        phone,
        city,
        address: address.trim(),
        notes: notes.trim() || undefined,
      },
      courier: cityMeta.courier,
      estimatedDelivery: cityMeta.eta,
      status: 'Confirmed',
    };

    onOrderPlaced(newOrder);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Pakistani Checkout"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-xl max-h-[92vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] bg-[var(--ios-bg)] border border-[var(--ios-separator)] shadow-[var(--ios-shadow-lg)] animate-sheet-up"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 px-5 py-4 ios-glass-strong border-b border-[var(--ios-separator)] flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[var(--ios-label)]">
              Express Checkout
            </h2>
            <p className="text-xs text-[var(--ios-label-tertiary)] flex items-center gap-1">
              <Lock className="w-3 h-3 text-[var(--ios-accent)]" />
              Nationwide Pakistani Delivery
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="w-9 h-9 rounded-full bg-[var(--ios-fill)] flex items-center justify-center text-[var(--ios-label)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          {error && (
            <div className="p-3 rounded-2xl bg-[var(--ios-red)]/10 border border-[var(--ios-red)]/25 text-xs font-medium text-[var(--ios-red)]">
              {error}
            </div>
          )}

          {/* Grouped iOS Inset Section: Delivery */}
          <div className="space-y-2">
            <h3 className="px-1 text-xs font-semibold uppercase tracking-wider text-[var(--ios-label-tertiary)]">
              Delivery Details
            </h3>
            <div className="rounded-[20px] bg-[var(--ios-surface)] border border-[var(--ios-separator)] divide-y divide-[var(--ios-separator)] overflow-hidden">
              <div className="px-4 py-3">
                <label className="block text-[11px] font-medium text-[var(--ios-label-tertiary)]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Ayesha Khan"
                  className="w-full mt-0.5 bg-transparent text-sm text-[var(--ios-label)] placeholder:text-[var(--ios-label-tertiary)] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[var(--ios-separator)]">
                <div className="px-4 py-3">
                  <label className="block text-[11px] font-medium text-[var(--ios-label-tertiary)]">
                    Mobile Number (Pakistan)
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(normalizePhoneInput(e.target.value))}
                    placeholder="0300-1234567"
                    className="w-full mt-0.5 bg-transparent text-sm text-[var(--ios-label)] placeholder:text-[var(--ios-label-tertiary)] focus:outline-none tabular-nums"
                  />
                </div>

                <div className="px-4 py-3">
                  <label className="block text-[11px] font-medium text-[var(--ios-label-tertiary)]">
                    City
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full mt-0.5 bg-transparent text-sm font-medium text-[var(--ios-label)] focus:outline-none cursor-pointer"
                  >
                    {PAKISTANI_CITIES.map((c) => (
                      <option key={c.name} value={c.name} className="bg-[var(--ios-surface)]">
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="px-4 py-3">
                <label className="block text-[11px] font-medium text-[var(--ios-label-tertiary)]">
                  Street / House / Sector Address
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House 14-B, Street 6, DHA Phase 5"
                  className="w-full mt-0.5 bg-transparent text-sm text-[var(--ios-label)] placeholder:text-[var(--ios-label-tertiary)] focus:outline-none"
                />
              </div>

              <div className="px-4 py-3">
                <label className="block text-[11px] font-medium text-[var(--ios-label-tertiary)]">
                  Rider Instructions (Optional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Call before arrival / deliver after 2 PM"
                  className="w-full mt-0.5 bg-transparent text-sm text-[var(--ios-label)] placeholder:text-[var(--ios-label-tertiary)] focus:outline-none"
                />
              </div>
            </div>

            <p className="px-2 text-[11px] text-[var(--ios-label-secondary)] flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-[var(--ios-accent)]" />
              Dispatch to <strong>{city}</strong> via {cityMeta.courier} ({cityMeta.eta})
            </p>
          </div>

          {/* Grouped iOS Inset Section: Payment */}
          <div className="space-y-2">
            <h3 className="px-1 text-xs font-semibold uppercase tracking-wider text-[var(--ios-label-tertiary)]">
              Payment Method
            </h3>
            <div className="rounded-[20px] bg-[var(--ios-surface)] border border-[var(--ios-separator)] divide-y divide-[var(--ios-separator)] overflow-hidden">
              {PAYMENT_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className="w-full px-4 py-3.5 flex items-center gap-3 text-left hover:bg-[var(--ios-surface-secondary)] ios-spring cursor-pointer"
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-[var(--ios-accent)] text-white'
                          : 'bg-[var(--ios-fill)] text-[var(--ios-label-secondary)]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[var(--ios-label)]">
                        {opt.title}
                      </p>
                      <p className="text-[11px] text-[var(--ios-label-secondary)] truncate">
                        {opt.subtitle}
                      </p>
                    </div>
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 ${
                        active ? 'text-[var(--ios-accent)]' : 'text-[var(--ios-separator)]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Order Total + Submit */}
          <div className="p-4 rounded-[20px] bg-[var(--ios-surface)] border border-[var(--ios-separator)] space-y-2 text-xs">
            <div className="flex justify-between text-[var(--ios-label-secondary)]">
              <span>Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
              <span className="tabular-nums">{formatPKR(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[var(--ios-accent)] font-medium">
                <span>Discount</span>
                <span className="tabular-nums">−{formatPKR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[var(--ios-label-secondary)]">
              <span>Delivery ({cityMeta.courier})</span>
              <span className="tabular-nums">{shipping === 0 ? 'FREE' : formatPKR(shipping)}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-[var(--ios-label)] pt-2 border-t border-[var(--ios-separator)]">
              <span>Payable Amount</span>
              <span className="tabular-nums">{formatPKR(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-full bg-[var(--ios-accent)] hover:bg-[var(--ios-accent-hover)] text-white text-sm font-semibold shadow-sm ios-spring ios-press cursor-pointer tabular-nums"
          >
            Place Order · {formatPKR(total)}
          </button>
        </form>
      </div>
    </div>
  );
}
