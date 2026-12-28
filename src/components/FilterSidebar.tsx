import { Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DEPARTMENTS } from '../data/commerce';
import type { CategoryFilter, Product } from '../types/shop';
import type { PriceBucket } from '../utils/shopLogic';
import { StarRating } from './StarRating';

interface FilterSidebarProps {
  products: Product[];
  category: CategoryFilter;
  priceBucket: PriceBucket;
  minRating: number;
  dealsOnly: boolean;
  expressOnly: boolean;
  savedOnly: boolean;
  savedCount: number;
  hasActiveFilters: boolean;
  onSelectCategory: (category: CategoryFilter) => void;
  onSelectPriceBucket: (bucket: PriceBucket) => void;
  onSelectMinRating: (rating: number) => void;
  onToggleDeals: () => void;
  onToggleExpress: () => void;
  onToggleSaved: () => void;
  onClearAll: () => void;
}

export function FilterSidebar({
  products,
  category,
  priceBucket,
  minRating,
  dealsOnly,
  expressOnly,
  savedOnly,
  savedCount,
  hasActiveFilters,
  onSelectCategory,
  onSelectPriceBucket,
  onSelectMinRating,
  onToggleDeals,
  onToggleExpress,
  onToggleSaved,
  onClearAll,
}: FilterSidebarProps) {
  const { t, num, deptName, lang } = useLanguage();

  const priceOptions: { id: PriceBucket; label: string }[] = [
    { id: 'all', label: t.anyPrice },
    { id: 'under-100', label: t.under100 },
    { id: '100-300', label: t.between100And300 },
    {
      id: '300-1000',
      label: lang === 'fa' ? '۳۰۰ تا ۱٬۰۰۰ دلار' : '$300 to $1,000',
    },
    {
      id: 'over-1000',
      label: lang === 'fa' ? 'بالای ۱٬۰۰۰ دلار' : '$1,000 & Above',
    },
  ];

  return (
    <aside
      aria-label={t.filters}
      className="space-y-5 rounded-xl border border-[#dfe3dd] bg-white p-4 text-xs text-[#18201e]"
    >
      {hasActiveFilters && (
        <div className="flex items-center justify-between border-b border-[#eceee9] pb-2.5">
          <span className="font-bold text-[#0e2a24]">{t.filters}</span>
          <button
            type="button"
            onClick={onClearAll}
            className="font-semibold text-[#0f6e5d] hover:text-[#c94026] hover:underline"
          >
            {t.clearAllFilters}
          </button>
        </div>
      )}

      {/* Delivery & Deals */}
      <div>
        <h3 className="text-xs font-bold text-[#0e2a24]">{t.dealsAndFulfillment}</h3>
        <div className="mt-2.5 space-y-2">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={expressOnly}
              onChange={onToggleExpress}
              className="h-3.5 w-3.5 accent-[#0f6e5d]"
            />
            <span className="inline-flex items-center gap-1 font-semibold text-[#0f6e5d]">
              <Check className="h-3.5 w-3.5 text-[#147a49]" aria-hidden="true" />
              {t.expressEligible}
            </span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={dealsOnly}
              onChange={onToggleDeals}
              className="h-3.5 w-3.5 accent-[#c94026]"
            />
            <span>{t.todaysDealsFilter}</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={savedOnly}
              onChange={onToggleSaved}
              className="h-3.5 w-3.5 accent-[#0f6e5d]"
            />
            <span className="tabular-nums">
              {t.savedWishlist} ({num(savedCount)})
            </span>
          </label>
        </div>
      </div>

      {/* Departments */}
      <div className="border-t border-[#eceee9] pt-4">
        <h3 className="text-xs font-bold text-[#0e2a24]">{t.department}</h3>
        <ul className="mt-2 space-y-1">
          <li>
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className={`flex w-full items-center justify-between rounded-lg px-2 py-1 text-start transition-colors hover:bg-[#f4f5f2] ${
                category === 'All' ? 'bg-[#e6f3f0] font-bold text-[#0e2a24]' : 'text-[#31403b]'
              }`}
            >
              <span>{t.allDepartments}</span>
              <span className="text-[#52605b] tabular-nums">{num(products.length)}</span>
            </button>
          </li>
          {DEPARTMENTS.map((dept) => {
            const count = products.filter((p) => p.category === dept.name).length;
            const active = category === dept.name;
            return (
              <li key={dept.name}>
                <button
                  type="button"
                  onClick={() => onSelectCategory(dept.name)}
                  className={`flex w-full items-center justify-between rounded-lg px-2 py-1 text-start transition-colors hover:bg-[#f4f5f2] ${
                    active ? 'bg-[#e6f3f0] font-bold text-[#0f6e5d]' : 'text-[#31403b]'
                  }`}
                >
                  <span>{deptName(dept.name)}</span>
                  <span className="text-[#52605b] tabular-nums">{num(count)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Customer Review */}
      <div className="border-t border-[#eceee9] pt-4">
        <h3 className="text-xs font-bold text-[#0e2a24]">{t.customerReviews}</h3>
        <ul className="mt-2 space-y-1.5">
          {[4.8, 4.5, 4.0].map((threshold) => {
            const active = minRating === threshold;
            return (
              <li key={threshold}>
                <button
                  type="button"
                  onClick={() => onSelectMinRating(active ? 0 : threshold)}
                  className={`flex w-full items-center gap-1.5 rounded-lg px-2 py-1 text-start transition-colors hover:bg-[#f4f5f2] ${
                    active ? 'bg-[#e6f3f0] font-bold text-[#0f6e5d]' : 'text-[#31403b]'
                  }`}
                >
                  <StarRating rating={threshold} />
                  <span className="tabular-nums">
                    {num(threshold.toFixed(1))} {t.andUp}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price */}
      <div className="border-t border-[#eceee9] pt-4">
        <h3 className="text-xs font-bold text-[#0e2a24]">{t.price}</h3>
        <ul className="mt-2 space-y-1">
          {priceOptions.map((option) => (
            <li key={option.id}>
              <button
                type="button"
                onClick={() => onSelectPriceBucket(option.id)}
                className={`block w-full rounded-lg px-2 py-1 text-start transition-colors hover:bg-[#f4f5f2] ${
                  priceBucket === option.id
                    ? 'bg-[#e6f3f0] font-bold text-[#0f6e5d]'
                    : 'text-[#31403b]'
                }`}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
