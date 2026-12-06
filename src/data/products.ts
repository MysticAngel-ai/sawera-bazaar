import { Category, Product } from '../types';

export const CATEGORIES: Category[] = [
  'All',
  'Women Pret',
  'Menswear',
  'Artisan Home',
  'Fragrances',
  'Leather & Craft',
];

export const FREE_SHIPPING_THRESHOLD = 5000;
export const STANDARD_SHIPPING_PKR = 250;

export const PAKISTANI_CITIES: { name: string; eta: string; courier: string }[] = [
  { name: 'Lahore', eta: '1–2 Working Days', courier: 'Sawera Express / TCS' },
  { name: 'Islamabad', eta: '2 Working Days', courier: 'TCS Overnight' },
  { name: 'Rawalpindi', eta: '2 Working Days', courier: 'TCS Overnight' },
  { name: 'Karachi', eta: '2–3 Working Days', courier: 'TCS / Leopards Air' },
  { name: 'Faisalabad', eta: '2 Working Days', courier: 'Leopards Courier' },
  { name: 'Multan', eta: '2–3 Working Days', courier: 'TCS Standard' },
  { name: 'Sialkot', eta: '1–2 Working Days', courier: 'TCS / Trax' },
  { name: 'Gujranwala', eta: '1–2 Working Days', courier: 'Leopards Courier' },
  { name: 'Peshawar', eta: '2–3 Working Days', courier: 'TCS Standard' },
  { name: 'Abbottabad', eta: '2–3 Working Days', courier: 'TCS Standard' },
  { name: 'Hyderabad', eta: '3 Working Days', courier: 'Leopards Courier' },
  { name: 'Bahawalpur', eta: '3 Working Days', courier: 'TCS Standard' },
  { name: 'Quetta', eta: '3–4 Working Days', courier: 'TCS Air' },
];

export const PROMO_CODES: Record<
  string,
  { label: string; type: 'percent' | 'flat'; value: number; minOrder: number }
> = {
  SAWERA10: { label: '10% Off Portfolio Launch', type: 'percent', value: 10, minOrder: 0 },
  PAK14: { label: 'Rs. 600 Off Orders Rs. 4,000+', type: 'flat', value: 600, minOrder: 4000 },
};

export const PRODUCTS: Product[] = [
  {
    id: 'chikankari-lawn-suit',
    name: 'Noor Chikankari 3-Piece Lawn',
    urduTag: 'چکن کاری لان',
    category: 'Women Pret',
    pricePkr: 6450,
    compareAtPkr: 7800,
    rating: 4.9,
    reviewCount: 142,
    originCity: 'Lahore',
    badge: 'Bestseller',
    image: './images/chikankari-lawn.jpg',
    description:
      'Breathable 90/70 Swiss-voile Pakistani lawn tailored in Lahore with tonal sage & ivory Resham chikankari embroidery, paired with a gossamer chiffon dupatta and straight-cut cambric trouser.',
    highlights: [
      '100% Combed Egyptian-grade Pakistani Cotton Lawn',
      'Hand-finished Chikankari front, daman & sleeve borders',
      'Includes stitched kurta, dyed cambric trouser & dupatta',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory Sage', hex: '#DCE3D8' },
      { name: 'Warm Sand', hex: '#E5D8C5' },
      { name: 'Mist Blue', hex: '#CFDCE6' },
    ],
    codEligible: true,
    deliveryDays: '1–3 Days',
  },
  {
    id: 'boski-shalwar-kameez',
    name: 'Classic Sultan Boski Suit',
    urduTag: 'بوسکی شلوار قمیض',
    category: 'Menswear',
    pricePkr: 8900,
    compareAtPkr: 10500,
    rating: 4.9,
    reviewCount: 98,
    originCity: 'Faisalabad',
    badge: 'Signature',
    image: './images/boski-kurta.jpg',
    description:
      'Fall-drape double-thread spun Boski Shalwar Kameez crafted for Jummah, Eid, and formal gatherings. Finished with discreet mother-of-pearl buttons and structured band collar.',
    highlights: [
      '8-Pound fine spun silk-finish Boski fabric',
      'Soft breathable weave with clean concealed placket',
      'Available in tailored stitch or 4.5m unstitched gift box',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'Unstitched'],
    colors: [
      { name: 'Natural Cream', hex: '#F3EAD8' },
      { name: 'Pearl Ivory', hex: '#F8F5EE' },
      { name: 'Soft Stone', hex: '#D6D2C9' },
    ],
    codEligible: true,
    deliveryDays: '2–3 Days',
  },
  {
    id: 'peshawari-chappal-heritage',
    name: 'Charsadda Heritage Chappal',
    urduTag: 'پشاوری چپل',
    category: 'Leather & Craft',
    pricePkr: 4650,
    compareAtPkr: 5400,
    rating: 4.8,
    reviewCount: 215,
    originCity: 'Peshawar',
    badge: 'Artisan Made',
    image: './images/peshawari-chappal.jpg',
    description:
      'Hand-lasted in Peshawar using vegetable-tanned full-grain cowhide, memory-foam cushioned footbed, and rugged stitched tread sole built for all-day urban comfort.',
    highlights: [
      'Full-grain vegetable-tanned Pakistani cowhide',
      'Padded suede footbed for zero break-in discomfort',
      'Matte antique brass buckle & hand-stitched welt',
    ],
    sizes: ['40', '41', '42', '43', '44', '45'],
    colors: [
      { name: 'Espresso Brown', hex: '#4A3224' },
      { name: 'Jet Black', hex: '#1F1F21' },
      { name: 'Mustard Tan', hex: '#9C6834' },
    ],
    codEligible: true,
    deliveryDays: '2–4 Days',
  },
  {
    id: 'multani-blue-pottery-vase',
    name: 'Multani Kashi Cobalt Vase',
    urduTag: 'ملتانی کاشی',
    category: 'Artisan Home',
    pricePkr: 3850,
    compareAtPkr: 4500,
    rating: 4.9,
    reviewCount: 64,
    originCity: 'Multan',
    badge: 'Limited Craft',
    image: './images/multani-pottery.jpg',
    description:
      'Wheel-thrown and hand-painted by third-generation Naqash artisans in Multan. Lead-free mineral cobalt and turquoise glazes fired at high heat for a timeless ceramic sheen.',
    highlights: [
      'Height: 24 cm — ideal for minimal consoles & desks',
      'Authentic mineral cobalt & Feroza hand-brushwork',
      'Double-foam export-grade safe courier packaging',
    ],
    sizes: ['24 cm', '30 cm'],
    colors: [
      { name: 'Cobalt & Feroza', hex: '#1F4E8C' },
      { name: 'Deep Turquoise', hex: '#2A8F9D' },
    ],
    codEligible: true,
    deliveryDays: '2–3 Days',
  },
  {
    id: 'oud-e-lahore-edp',
    name: 'Oud-e-Lahore Extrait 50ml',
    urduTag: 'عودِ لاہور',
    category: 'Fragrances',
    pricePkr: 5200,
    compareAtPkr: 6200,
    rating: 4.9,
    reviewCount: 179,
    originCity: 'Lahore',
    badge: 'New Drop',
    image: './images/oud-lahore.jpg',
    description:
      'A refined modern Pakistani fragrance opening with saffron and bergamot, settling into smoky aged agarwood, Damascus rose, and warm Margalla cedarwood. 10+ hour skin longevity.',
    highlights: [
      '30% Extrait de Parfum oil concentration',
      'Notes: Kashmiri Saffron, Aged Oud, Warm Amber',
      'Housed in heavy smoked glass with magnetic brass cap',
    ],
    sizes: ['50 ml', '100 ml'],
    colors: [{ name: 'Smoked Amber', hex: '#6E4C36' }],
    codEligible: true,
    deliveryDays: '1–3 Days',
  },
  {
    id: 'sawera-heritage-gift-set',
    name: 'Sawera Heritage Gift Trunk',
    urduTag: 'تحفۂ لاہور',
    category: 'Artisan Home',
    pricePkr: 13900,
    compareAtPkr: 16850,
    rating: 5.0,
    reviewCount: 46,
    originCity: 'Lahore & Multan',
    badge: 'Curated Set',
    image: './images/hero-banner.jpg',
    description:
      'Our signature Pakistani gift box uniting three iconic regional crafts: an ivory chikankari stole, Oud-e-Lahore 50ml Extrait, and a miniature hand-painted Multani Kashi vase.',
    highlights: [
      'Includes Chikankari Stole, Oud 50ml & Multani Vase',
      'Save Rs. 2,950 compared to individual pieces',
      'Presented in a rigid linen-wrapped Sawera gift box',
    ],
    sizes: ['Signature Box'],
    colors: [
      { name: 'Ivory & Cobalt', hex: '#E8DFD1' },
      { name: 'Sage & Brass', hex: '#BFC8B8' },
    ],
    codEligible: true,
    deliveryDays: '2–3 Days',
  },
];
