import { CheckCircle2, Clock, MapPin, Package, Truck } from 'lucide-react';
import { Order } from '../types';
import { formatOrderDate, formatPKR } from '../utils/format';

interface OrdersViewProps {
  orders: Order[];
  onBrowseShop: () => void;
}

const PAYMENT_LABELS: Record<Order['paymentMethod'], string> = {
  cod: 'Cash on Delivery',
  jazzcash: 'JazzCash',
  easypaisa: 'Easypaisa',
  bank: 'Raast / Bank IBFT',
};

export function OrdersView({ orders, onBrowseShop }: OrdersViewProps) {
  if (orders.length === 0) {
    return (
      <div className="ios-card p-10 text-center max-w-lg mx-auto my-8 space-y-4">
        <div className="w-16 h-16 rounded-[20px] bg-[var(--ios-fill-secondary)] flex items-center justify-center mx-auto">
          <Package className="w-7 h-7 text-[var(--ios-label-tertiary)]" />
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-[var(--ios-label)]">
            No Orders Yet
          </h2>
          <p className="text-xs text-[var(--ios-label-secondary)] mt-1">
            When you place an order via Cash on Delivery, JazzCash, or Easypaisa, your live courier tracking and receipt will appear here.
          </p>
        </div>
        <button
          type="button"
          onClick={onBrowseShop}
          className="h-10 px-5 rounded-full bg-[var(--ios-accent)] text-white text-xs font-semibold ios-press cursor-pointer"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <section className="space-y-4 max-w-4xl mx-auto">
      <div className="flex items-center justify-between px-1">
        <div>
          <h2 className="font-display text-2xl font-bold text-[var(--ios-label)]">
            Your Orders
          </h2>
          <p className="text-xs text-[var(--ios-label-secondary)]">
            Tracked nationwide via TCS &amp; Leopards Express
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <article key={order.id} className="ios-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--ios-separator)]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-base text-[var(--ios-label)] tabular-nums">
                    {order.id}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--ios-accent-soft)] text-[var(--ios-accent)]">
                    {order.status}
                  </span>
                </div>
                <p className="text-xs text-[var(--ios-label-tertiary)] mt-0.5 flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  {formatOrderDate(order.createdAt)} · {PAYMENT_LABELS[order.paymentMethod]}
                </p>
              </div>

              <div className="text-right">
                <p className="text-base font-bold text-[var(--ios-label)] tabular-nums">
                  {formatPKR(order.totalPkr)}
                </p>
                <p className="text-[11px] text-[var(--ios-label-secondary)] flex items-center justify-end gap-1">
                  <MapPin className="w-3 h-3 text-[var(--ios-accent)]" />
                  {order.customer.city} ({order.estimatedDelivery})
                </p>
              </div>
            </div>

            {/* iOS Timeline */}
            <div className="grid grid-cols-3 gap-2 text-[11px]">
              <div className="flex items-center gap-1.5 text-[var(--ios-accent)] font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Confirmed</span>
              </div>
              <div className="flex items-center gap-1.5 text-[var(--ios-label-secondary)]">
                <Package className="w-4 h-4 shrink-0 text-[var(--ios-accent)]" />
                <span>Packing in Lahore</span>
              </div>
              <div className="flex items-center gap-1.5 text-[var(--ios-label-tertiary)]">
                <Truck className="w-4 h-4 shrink-0" />
                <span>{order.courier}</span>
              </div>
            </div>

            {/* Line Items */}
            <div className="space-y-2 pt-2 border-t border-[var(--ios-separator)]">
              {order.items.map((item) => (
                <div key={item.key} className="flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-10 h-10 rounded-xl object-cover bg-[#F5F5F7] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-[var(--ios-label)] truncate">
                        {item.product.name}
                      </p>
                      <p className="text-[11px] text-[var(--ios-label-tertiary)]">
                        {item.size} · {item.color.name} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold text-[var(--ios-label)] tabular-nums shrink-0">
                    {formatPKR(item.product.pricePkr * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-[var(--ios-label-secondary)] bg-[var(--ios-fill-secondary)] rounded-xl px-3 py-2">
              Delivering to <strong>{order.customer.fullName}</strong> ({order.customer.phone}) —{' '}
              {order.customer.address}, {order.customer.city}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
