import { ArrowRight, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { formatPKR } from '../utils/format';

interface HeroSectionProps {
  onExplore: () => void;
  onApplyPromo: (code: string) => void;
  onSelectFeatured: (productId: string) => void;
}

export function HeroSection({
  onExplore,
  onApplyPromo,
  onSelectFeatured,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden rounded-[28px] bg-[var(--ios-surface)] border border-[var(--ios-separator)] shadow-[var(--ios-shadow)]">
      {/* Background Editorial Photography on Desktop */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 space-y-5 flex flex-col justify-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--ios-accent-soft)] text-[var(--ios-accent)] text-xs font-semibold w-fit">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sawera Pakistan · Curated Capsule</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.1] text-[var(--ios-label)]">
              Pakistani Craft,
              <br />
              <span className="text-[var(--ios-accent)]">Designed for Today.</span>
            </h1>
            <p className="font-urdu text-sm sm:text-base text-[var(--ios-label-secondary)]" dir="rtl">
              روایتی پاکستانی ہنر اور جدید سادگی کا حسین امتزاج
            </p>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ios-label-secondary)] max-w-lg">
            Lahore chikankari, Faisalabad Boski, Multani Kashi pottery, and Charsadda leather — presented in a calm, iOS-inspired storefront with Cash on Delivery across Pakistan.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onExplore}
              className="h-11 px-5 rounded-full bg-[var(--ios-accent)] hover:bg-[var(--ios-accent-hover)] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-sm ios-spring ios-press cursor-pointer"
            >
              <span>Shop Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onApplyPromo('SAWERA10')}
              className="h-11 px-4 rounded-full bg-[var(--ios-fill)] hover:bg-[var(--ios-fill-secondary)] text-[var(--ios-label)] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 ios-spring ios-press cursor-pointer"
            >
              <span>10% Off Code:</span>
              <span className="px-2 py-0.5 rounded-full bg-[var(--ios-surface)] border border-[var(--ios-separator)] text-[var(--ios-accent)] font-bold tracking-wide">
                SAWERA10
              </span>
            </button>
          </div>

          {/* Trust Pills */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-[var(--ios-label-secondary)]">
            <div className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[var(--ios-accent)]" />
              <span>Free TCS Delivery Rs. 5,000+</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--ios-accent)]" />
              <span>COD · JazzCash · Easypaisa</span>
            </div>
          </div>
        </div>

        {/* Right Editorial Image + Floating iOS Pill */}
        <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] bg-[#E9E2D6] dark:bg-[#232220] overflow-hidden">
          <img
            src="./images/hero-banner.jpg"
            alt="Sawera Pakistani Heritage Craft Collection"
            className="w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[var(--ios-surface)]/25 lg:via-transparent lg:to-transparent pointer-events-none" />

          {/* Floating iOS Glass Quick-Card */}
          <button
            type="button"
            onClick={() => onSelectFeatured('sawera-heritage-gift-set')}
            className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:w-72 rounded-[20px] ios-glass-strong border border-white/30 dark:border-white/10 p-3.5 text-left shadow-lg flex items-center justify-between gap-3 ios-spring ios-press cursor-pointer"
          >
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--ios-accent)]">
                Featured Gift Trunk
              </p>
              <p className="text-xs font-bold text-[var(--ios-label)] truncate mt-0.5">
                Sawera Heritage Gift Trunk
              </p>
              <p className="text-xs font-semibold text-[var(--ios-label-secondary)] tabular-nums mt-0.5">
                {formatPKR(13900)} · Save Rs. 2,950
              </p>
            </div>
            <div className="w-8 h-8 rounded-full bg-[var(--ios-accent)] text-white flex items-center justify-center shrink-0">
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
