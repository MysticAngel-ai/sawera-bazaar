import { Award, MapPin, PhoneCall, RefreshCw, ShieldCheck, Truck } from 'lucide-react';

interface AboutViewProps {
  onExplore: () => void;
}

const CITIES = [
  { city: 'Lahore', craft: 'Chikankari Lawn, Khussa & Oud Studio' },
  { city: 'Faisalabad', craft: '8-Pound Fine Spun Boski & Cotton Looms' },
  { city: 'Multan', craft: 'Hand-Painted Mineral Cobalt Kashi Pottery' },
  { city: 'Peshawar', craft: 'Charsadda Full-Grain Heritage Chappal' },
  { city: 'Sialkot', craft: 'Export-Grade Aniline Leather Goods' },
  { city: 'Khewra & Kashmir', craft: 'Pink Rock Salt Lamps & Sozni Pashmina' },
];

export function AboutView({ onExplore }: AboutViewProps) {
  return (
    <section className="max-w-5xl mx-auto space-y-6">
      <div className="ios-card p-6 sm:p-8 space-y-4">
        <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-[var(--ios-accent-soft)] text-[var(--ios-accent)]">
          Sawera Portfolio · E-Commerce Showcase
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ios-label)]">
          A modern Pakistani storefront crafted with iOS precision.
        </h2>
        <p className="text-sm leading-relaxed text-[var(--ios-label-secondary)] max-w-3xl">
          Sawera brings together Pakistan&apos;s finest regional workshops in an uncluttered, Apple-inspired shopping experience — combining translucent glass surfaces, crisp PKR pricing, instant search, and seamless Cash on Delivery, JazzCash, and Easypaisa checkout.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={onExplore}
            className="h-10 px-5 rounded-full bg-[var(--ios-accent)] text-white text-xs font-semibold ios-press cursor-pointer"
          >
            Back to Storefront
          </button>
        </div>
      </div>

      {/* Artisan Cities Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CITIES.map((item) => (
          <div key={item.city} className="ios-card p-5 space-y-2">
            <div className="flex items-center gap-2 text-[var(--ios-accent)]">
              <MapPin className="w-4 h-4" />
              <h3 className="font-display font-bold text-sm text-[var(--ios-label)]">
                {item.city}
              </h3>
            </div>
            <p className="text-xs text-[var(--ios-label-secondary)] leading-relaxed">
              {item.craft}
            </p>
          </div>
        ))}
      </div>

      {/* Service Promises */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            icon: Truck,
            title: 'TCS & Leopards',
            desc: '2–4 working day dispatch across 100+ cities in Pakistan.',
          },
          {
            icon: ShieldCheck,
            title: 'Open Parcel Check',
            desc: 'Verify quality on Cash on Delivery orders before settling.',
          },
          {
            icon: RefreshCw,
            title: '7-Day Exchange',
            desc: 'Effortless size exchange from Lahore, Karachi, or Islamabad.',
          },
          {
            icon: PhoneCall,
            title: 'WhatsApp Concierge',
            desc: 'Direct sizing & bespoke gift-wrapping help 10 AM – 9 PM PKT.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="ios-card p-5 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[var(--ios-accent-soft)] text-[var(--ios-accent)] flex items-center justify-center">
                <Icon className="w-4 h-4" />
              </div>
              <h4 className="font-display font-semibold text-sm text-[var(--ios-label)] flex items-center gap-1.5">
                {card.title}
              </h4>
              <p className="text-xs text-[var(--ios-label-secondary)] leading-relaxed">
                {card.desc}
              </p>
            </div>
          );
        })}
      </div>

      <div className="ios-card p-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--ios-label-secondary)]">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-[var(--ios-accent)]" />
          <span>Designed &amp; built for Sawera&apos;s Portfolio · Pakistan Edition</span>
        </div>
        <span>Gulberg III, Lahore · hello@sawerastudio.pk</span>
      </div>
    </section>
  );
}
