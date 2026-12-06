import { Heart, MapPin, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AboutView } from './components/AboutView';
import { BottomTabBar } from './components/BottomTabBar';
import { CartSheet } from './components/CartSheet';
import { CategoryBar } from './components/CategoryBar';
import { CheckoutSheet } from './components/CheckoutSheet';
import { DynamicToast } from './components/DynamicToast';
import { HeroSection } from './components/HeroSection';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { OrdersView } from './components/OrdersView';
import { ProductCard } from './components/ProductCard';
import { ProductSheet } from './components/ProductSheet';
import { TopNav } from './components/TopNav';
import { PRODUCTS, PROMO_CODES } from './data/products';
import {
  CartItem,
  Category,
  Order,
  Product,
  ProductColor,
  SortOption,
  TabView,
  ToastNotice,
} from './types';

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() =>
    loadStorage('sawera_dark_mode', false)
  );
  const [activeTab, setActiveTab] = useState<TabView>('shop');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [search, setSearch] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() => loadStorage('sawera_cart', []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadStorage('sawera_wishlist', [])
  );
  const [orders, setOrders] = useState<Order[]>(() => loadStorage('sawera_orders', []));
  const [promoCode, setPromoCode] = useState<string>(() =>
    loadStorage('sawera_promo', '')
  );

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [recentOrder, setRecentOrder] = useState<Order | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  const catalogRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('sawera_dark_mode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('sawera_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('sawera_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('sawera_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('sawera_promo', JSON.stringify(promoCode));
  }, [promoCode]);

  function showToast(title: string, subtitle?: string, tone: ToastNotice['tone'] = 'success') {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), title, subtitle, tone });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const queryMatch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.originCity.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query);
      return catMatch && queryMatch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.pricePkr - b.pricePkr);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.pricePkr - a.pricePkr);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [selectedCategory, search, sortBy]);

  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  function handleAddToCart(
    product: Product,
    size: string,
    color: ProductColor,
    qty: number
  ) {
    const key = `${product.id}__${size}__${color.name}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: Math.min(10, i.quantity + qty) } : i
        );
      }
      return [...prev, { key, product, size, color, quantity: qty }];
    });
    showToast('Added to Bag', `${product.name} (${size})`);
  }

  function handleQuickAdd(product: Product) {
    handleAddToCart(
      product,
      product.sizes[0] ?? 'Standard',
      product.colors[0] ?? { name: 'Default', hex: '#DDD' },
      1
    );
  }

  function handleUpdateQty(key: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveCartItem(key: string) {
    setCart((prev) => prev.filter((i) => i.key !== key));
  }

  function handleToggleWishlist(id: string) {
    const exists = wishlist.includes(id);
    setWishlist((prev) => (exists ? prev.filter((x) => x !== id) : [...prev, id]));
    const prod = PRODUCTS.find((p) => p.id === id);
    showToast(
      exists ? 'Removed from Saved' : 'Saved to Wishlist',
      prod?.name,
      exists ? 'info' : 'success'
    );
  }

  function handleApplyPromo(rawCode: string) {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      setPromoCode('');
      return;
    }
    const found = PROMO_CODES[code];
    if (!found) {
      showToast('Invalid Promo Code', 'Try SAWERA10 or PAK14', 'warning');
      return;
    }
    setPromoCode(code);
    showToast(`Promo ${code} Applied`, found.label, 'info');
  }

  function handleOrderPlaced(order: Order) {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setPromoCode('');
    setCheckoutOpen(false);
    setRecentOrder(order);
    showToast('Order Confirmed', `${order.id} · ${order.customer.city}`);
  }

  function scrollToCatalog() {
    setActiveTab('shop');
    window.setTimeout(() => {
      catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  return (
    <div className="min-h-screen flex flex-col pb-24 md:pb-10">
      <DynamicToast toast={toast} />

      <TopNav
        search={search}
        onSearchChange={setSearch}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        ordersCount={orders.length}
        onOpenCart={() => setCartOpen(true)}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 sm:pt-7 space-y-7">
        {activeTab === 'shop' && (
          <>
            <HeroSection
              onExplore={scrollToCatalog}
              onApplyPromo={(code) => {
                handleApplyPromo(code);
                setCartOpen(true);
              }}
              onSelectFeatured={(id) => {
                const found = PRODUCTS.find((p) => p.id === id);
                if (found) setActiveProduct(found);
              }}
            />

            {/* Highlights Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {
                  icon: Truck,
                  title: 'Nationwide TCS',
                  sub: 'Free above Rs. 5,000',
                },
                {
                  icon: ShieldCheck,
                  title: 'Open Parcel COD',
                  sub: 'Inspect before paying',
                },
                {
                  icon: MapPin,
                  title: 'Regional Workshops',
                  sub: 'Lahore, Multan & Peshawar',
                },
                {
                  icon: Sparkles,
                  title: 'Curated Quality',
                  sub: '7-day easy exchange',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[var(--ios-surface)] border border-[var(--ios-separator)] px-4 py-3 flex items-center gap-3 shadow-2xs"
                  >
                    <div className="w-8 h-8 rounded-xl bg-[var(--ios-accent-soft)] text-[var(--ios-accent)] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--ios-label)] truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[var(--ios-label-tertiary)] truncate">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Catalog Section */}
            <section ref={catalogRef} className="space-y-4 scroll-mt-20">
              <div className="flex items-end justify-between px-1">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[var(--ios-label)]">
                    Curated Pieces
                  </h2>
                  <p className="text-xs text-[var(--ios-label-secondary)]">
                    Handpicked Pakistani apparel, leather, ceramics &amp; attar
                  </p>
                </div>
              </div>

              <CategoryBar
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                sortBy={sortBy}
                onSortChange={setSortBy}
                itemCount={filteredProducts.length}
              />

              {filteredProducts.length === 0 ? (
                <div className="ios-card p-10 text-center space-y-3">
                  <p className="font-display font-semibold text-base text-[var(--ios-label)]">
                    No matching pieces found
                  </p>
                  <p className="text-xs text-[var(--ios-label-secondary)]">
                    Try clearing your search or switching back to All categories.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      setSelectedCategory('All');
                    }}
                    className="h-9 px-4 rounded-full bg-[var(--ios-accent)] text-white text-xs font-semibold cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlist.includes(product.id)}
                      onToggleWishlist={handleToggleWishlist}
                      onSelect={setActiveProduct}
                      onQuickAdd={handleQuickAdd}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {activeTab === 'saved' && (
          <section className="space-y-5">
            <div className="px-1">
              <h2 className="font-display text-2xl font-bold text-[var(--ios-label)]">
                Saved Pieces
              </h2>
              <p className="text-xs text-[var(--ios-label-secondary)]">
                Your curated Pakistani wishlist
              </p>
            </div>

            {savedProducts.length === 0 ? (
              <div className="ios-card p-10 text-center max-w-lg mx-auto space-y-4">
                <div className="w-16 h-16 rounded-[20px] bg-[var(--ios-fill-secondary)] flex items-center justify-center mx-auto">
                  <Heart className="w-7 h-7 text-[var(--ios-label-tertiary)]" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[var(--ios-label)]">
                    Nothing saved yet
                  </h3>
                  <p className="text-xs text-[var(--ios-label-secondary)] mt-1">
                    Tap the heart icon on any piece to save it here for later.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('shop')}
                  className="h-10 px-5 rounded-full bg-[var(--ios-accent)] text-white text-xs font-semibold cursor-pointer"
                >
                  Explore Store
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {savedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted
                    onToggleWishlist={handleToggleWishlist}
                    onSelect={setActiveProduct}
                    onQuickAdd={handleQuickAdd}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'orders' && (
          <OrdersView orders={orders} onBrowseShop={() => setActiveTab('shop')} />
        )}

        {activeTab === 'about' && <AboutView onExplore={() => setActiveTab('shop')} />}
      </main>

      {/* Subtle Footer */}
      <footer className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-12 pb-4">
        <div className="border-t border-[var(--ios-separator)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--ios-label-tertiary)]">
          <p>
            <strong className="text-[var(--ios-label-secondary)]">Sawera® Pakistan</strong> ·
            Crafted in Lahore, Multan &amp; Peshawar
          </p>
          <p>Prices in PKR · Cash on Delivery, JazzCash &amp; Easypaisa</p>
        </div>
      </footer>

      <BottomTabBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        ordersCount={orders.length}
        onOpenCart={() => setCartOpen(true)}
      />

      <ProductSheet
        product={activeProduct}
        isWishlisted={activeProduct ? wishlist.includes(activeProduct.id) : false}
        onClose={() => setActiveProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CartSheet
        open={cartOpen}
        items={cart}
        promoCode={promoCode}
        onApplyPromo={handleApplyPromo}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutSheet
        open={checkoutOpen}
        items={cart}
        promoCode={promoCode}
        onClose={() => setCheckoutOpen(false)}
        onOrderPlaced={handleOrderPlaced}
      />

      <OrderSuccessModal
        order={recentOrder}
        onClose={() => setRecentOrder(null)}
        onViewOrders={() => {
          setRecentOrder(null);
          setActiveTab('orders');
        }}
      />
    </div>
  );
}
