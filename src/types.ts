export type Category =
  | 'All'
  | 'Women Pret'
  | 'Menswear'
  | 'Artisan Home'
  | 'Fragrances'
  | 'Leather & Craft';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export type TabView = 'shop' | 'saved' | 'orders' | 'about';

export type PaymentMethod = 'cod' | 'jazzcash' | 'easypaisa' | 'bank';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  urduTag: string;
  category: Exclude<Category, 'All'>;
  pricePkr: number;
  compareAtPkr?: number;
  rating: number;
  reviewCount: number;
  originCity: string;
  badge?: string;
  image: string;
  description: string;
  highlights: string[];
  sizes: string[];
  colors: ProductColor[];
  codEligible: boolean;
  deliveryDays: string;
}

export interface CartItem {
  key: string;
  product: Product;
  size: string;
  color: ProductColor;
  quantity: number;
}

export interface OrderCustomer {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  notes?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotalPkr: number;
  discountPkr: number;
  shippingPkr: number;
  totalPkr: number;
  paymentMethod: PaymentMethod;
  customer: OrderCustomer;
  courier: string;
  estimatedDelivery: string;
  status: 'Confirmed' | 'Packed in Lahore' | 'Dispatched';
}

export interface ToastNotice {
  id: number;
  title: string;
  subtitle?: string;
  tone?: 'success' | 'info' | 'warning';
}
