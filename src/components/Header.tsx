import { type FormEvent } from 'react';
import {
  ChevronDown,
  Globe,
  Heart,
  MapPin,
  Menu,
  Package,
  Search,
  ShoppingBag,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DEPARTMENTS } from '../data/commerce';
import type { CategoryFilter } from '../types/shop';
import type { DeliveryLocation } from '../utils/storage';

interface HeaderProps {
  cartCount: number;
  orderCount: number;
  savedCount: number;
  location: DeliveryLocation;
  searchQuery: string;
  searchCategory: CategoryFilter;
  activeCategory: CategoryFilter;
  dealsOnly: boolean;
  onSearchQueryChange: (query: string) => void;
  onSearchCategoryChange: (category: CategoryFilter) => void;
  onSearchSubmit: () => void;
  onOpenMenu: () => void;
  onOpenLocation: () => void;
  onOpenCart: () => void;
  onOpenOrders: () => void;
  onOpenSaved: () => void;
  onNavigateCategory: (category: CategoryFilter) => void;
  onToggleDeals: () => void;
  onScrollToServices: () => void;
  onGoHome: () => void;
}

export function Header({
  cartCount,
  orderCount,
  savedCount,
  location,
  searchQuery,
  searchCategory,
  activeCategory,
  dealsOnly,
  onSearchQueryChange,
  onSearchCategoryChange,
  onSearchSubmit,
  onOpenMenu,
  onOpenLocation,
  onOpenCart,
  onOpenOrders,
  onOpenSaved,
  onNavigateCategory,
  onToggleDeals,
  onScrollToServices,
  onGoHome,
}: HeaderProps) {
  const { t, num, toggleLang, deptShort, cityLabel, lang } = useLanguage();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearchSubmit();
  }

  return (
    <header className="sticky top-0 z-40 w-full select-none shadow-sm">
      {/* Main Forest-Slate Header Bar — distinct original brand identity */}
      <div className="bg-[#0e2a24] text-white">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-x-3 gap-y-2.5 px-3 py-2.5 sm:px-5 lg:flex-nowrap lg:gap-4">
          {/* Geometric Kanso Wordmark (no Amazon smile) */}
          <button
            type="button"
            onClick={onGoHome}
            aria-label={`${t.brandName} home`}
            className="flex shrink-0 items-center gap-2.5 rounded-lg px-1.5 py-1 text-start transition-colors hover:bg-white/10"
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0f6e5d] ring-1 ring-white/20"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-white" fill="none">
                <rect x="4" y="4" width="7" height="7" rx="1.5" fill="currentColor" />
                <rect x="13" y="4" width="7" height="7" rx="3.5" fill="#f3a683" />
                <rect x="4" y="13" width="7" height="7" rx="3.5" fill="#8ad8c7" />
                <rect x="13" y="13" width="7" height="7" rx="1.5" fill="currentColor" />
              </svg>
            </span>
            <span className="leading-none">
              <span className="block text-lg font-extrabold tracking-tight text-white">
                {t.brandName}
              </span>
              <span className="mt-0.5 block text-[10px] font-medium tracking-wider text-[#9ec4ba] uppercase">
                {t.brandTagline}
              </span>
            </span>
          </button>

          {/* Deliver To */}
          <button
            type="button"
            onClick={onOpenLocation}
            className="hidden shrink-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-start transition-colors hover:bg-white/10 md:flex"
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#8ad8c7]" aria-hidden="true" />
            <span className="leading-tight">
              <span className="block text-[10px] text-[#b4ccc5]">{t.deliverTo}</span>
              <span className="block whitespace-nowrap text-xs font-semibold text-white">
                {cityLabel(location.city)} {num(location.postalCode)}
              </span>
            </span>
          </button>

          {/* Rounded Search Pill */}
          <form
            onSubmit={handleSubmit}
            className="order-last flex w-full basis-full min-w-0 overflow-hidden rounded-full bg-white shadow-inner focus-within:ring-2 focus-within:ring-[#5fd1b8] lg:order-none lg:w-auto lg:basis-auto lg:flex-1"
          >
            <div className="relative hidden shrink-0 border-e border-[#dfe3dd] bg-[#f4f5f2] sm:block">
              <label htmlFor="header-category-select" className="sr-only">
                {t.searchDepartment}
              </label>
              <select
                id="header-category-select"
                value={searchCategory}
                onChange={(e) => onSearchCategoryChange(e.target.value as CategoryFilter)}
                className="h-10 appearance-none bg-transparent ps-4 pe-8 text-xs font-semibold text-[#18201e] hover:bg-[#e8ebe6] focus:outline-none"
              >
                <option value="All">{t.all}</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept.name} value={dept.name}>
                    {deptShort(dept.name, dept.shortLabel)}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute end-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52605b]"
                aria-hidden="true"
              />
            </div>

            <label htmlFor="header-search-input" className="sr-only">
              {t.searchPlaceholder}
            </label>
            <input
              id="header-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="h-10 min-w-0 flex-1 bg-transparent px-4 text-sm text-[#18201e] placeholder:text-[#66736e] focus:outline-none"
            />

            <button
              type="submit"
              aria-label={t.searchButton}
              className="m-1 flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-[#0f6e5d] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0a5447]"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.searchButton}</span>
            </button>
          </form>

          {/* End Utility Controls */}
          <div className="ms-auto flex shrink-0 items-center gap-1.5 lg:ms-0">
            {/* Prominent Language Switcher (EN / فارسی) */}
            <button
              type="button"
              onClick={toggleLang}
              title={t.languageSwitchTitle}
              aria-label={t.languageSwitchTitle}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              <Globe className="h-3.5 w-3.5 text-[#8ad8c7]" aria-hidden="true" />
              <span>{lang === 'en' ? 'فارسی' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenSaved}
              className="hidden shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-start transition-colors hover:bg-white/10 xl:flex"
            >
              <Heart className="h-4 w-4 text-[#f3a683]" aria-hidden="true" />
              <span className="leading-tight">
                <span className="block text-[10px] text-[#b4ccc5]">{t.savedLists}</span>
                <span className="block whitespace-nowrap text-xs font-semibold text-white tabular-nums">
                  {t.wishlist} ({num(savedCount)})
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenOrders}
              className="hidden shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-start transition-colors hover:bg-white/10 sm:flex"
            >
              <Package className="h-4 w-4 text-[#8ad8c7]" aria-hidden="true" />
              <span className="leading-tight">
                <span className="block text-[10px] text-[#b4ccc5]">{t.returns}</span>
                <span className="block whitespace-nowrap text-xs font-semibold text-white tabular-nums">
                  {t.orders}
                  {orderCount > 0 ? ` (${num(orderCount)})` : ''}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`${t.cart}, ${num(cartCount)}`}
              className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-[#0f6e5d] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#138571]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t.cart}</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-extrabold text-[#0e2a24] tabular-nums">
                {num(cartCount)}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Clean White Secondary Department Strip (distinct from Amazon's dark bar) */}
      <nav
        aria-label={t.departmentsAndLinks}
        className="border-b border-[#dfe3dd] bg-white text-[#18201e]"
      >
        <div className="no-scrollbar mx-auto flex max-w-[1500px] items-center gap-1 overflow-x-auto px-3 py-1.5 sm:px-5">
          <button
            type="button"
            onClick={onOpenMenu}
            className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#0e2a24] transition-colors hover:bg-[#eceee9]"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            {t.all}
          </button>

          <span className="mx-1 h-4 w-px shrink-0 bg-[#dfe3dd]" aria-hidden="true" />

          <button
            type="button"
            onClick={onToggleDeals}
            className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              dealsOnly
                ? 'bg-[#fdf0ec] text-[#c94026]'
                : 'text-[#c94026] hover:bg-[#fdf0ec]'
            }`}
          >
            {t.todaysDeals}
          </button>

          {DEPARTMENTS.map((dept) => {
            const isActive = activeCategory === dept.name && !dealsOnly;
            return (
              <button
                key={dept.name}
                type="button"
                onClick={() => onNavigateCategory(dept.name)}
                className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#0e2a24] font-semibold text-white'
                    : 'text-[#31403b] hover:bg-[#eceee9] hover:text-[#0e2a24]'
                }`}
              >
                {deptShort(dept.name, dept.shortLabel)}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onScrollToServices}
            className="ms-auto hidden shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold text-[#0f6e5d] transition-colors hover:bg-[#e6f3f0] md:inline-flex"
          >
            {t.deliveryAndPayment}
          </button>

          <button
            type="button"
            onClick={onOpenLocation}
            className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#0f6e5d] hover:bg-[#e6f3f0] md:hidden"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {cityLabel(location.city)}
          </button>
        </div>
      </nav>
    </header>
  );
}
