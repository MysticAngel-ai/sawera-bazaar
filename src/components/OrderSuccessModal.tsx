import { CheckCircle2, Package, Truck, X } from 'lucide-react';
import { Order } from '../types';
import { formatPKR } from '../utils/format';

interface OrderSuccessModalProps {
  order: Order | null;
  onClose: () => void;
  onViewOrders: () => void;
}

export function OrderSuccessModal({ order, onClose, onViewOrders }: OrderSuccessModalProps) {
  if (!order) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Order Confirmed"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md rounded-t-[28px] sm:rounded-[28px] bg-[var(--ios-surface)] border border-[var(--ios-separator)] shadow-[var(--ios-shadow-lg)] p-6 text-center space-y-5 animate-sheet-up"
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full bg-[var(--ios-fill)] flex items-center justify-center text-[var(--ios-label)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="w-16 h-16 rounded-full bg-[var(--ios-accent-soft)] text-[var(--ios-accent)] flex items-center justify-center mx-auto -mt-4">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ios-accent)]">
            Shukriya, {order.customer.fullName.split(' ')[0]}!
          </p>
          <h2 className="font-display text-2xl font-bold text-[var(--ios-label)]">
            Order Confirmed
          </h2>
          <p className="text-xs text-[var(--ios-label-secondary)]">
            Order ID <strong className="text-[var(--ios-label)] tabular-nums">{order.id}</strong> is queued for dispatch to{' '}
            <strong>{order.customer.city}</strong>.
          </p>
        </div>

        <div className="rounded-2xl bg-[var(--ios-surface-secondary)] border border-[var(--ios-separator)] p-4 text-left space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-[var(--ios-label-secondary)]">Total Amount</span>
            <span className="font-bold text-[var(--ios-label)] tabular-nums">
              {formatPKR(order.totalPkr)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--ios-label-secondary)]">Courier Partner</span>
            <span className="font-medium text-[var(--ios-label)] inline-flex items-center gap-1">
              <Truck className="w-3.5 h-3.5 text-[var(--ios-accent)]" />
              {order.courier}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--ios-label-secondary)]">Estimated Arrival</span>
            <span className="font-medium text-[var(--ios-label)]">{order.estimatedDelivery}</span>
          </div>
        </div>

        <div className="flex gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-11 rounded-full bg-[var(--ios-fill)] text-[var(--ios-label)] text-xs font-semibold ios-press cursor-pointer"
          >
            Continue Shopping
          </button>
          <button
            type="button"
            onClick={onViewOrders}
            className="flex-1 h-11 rounded-full bg-[var(--ios-accent)] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 ios-press cursor-pointer"
          >
            <Package className="w-3.5 h-3.5" />
            <span>Track Order</span>
          </button>
        </div>
      </div>
    </div>
  );
}
