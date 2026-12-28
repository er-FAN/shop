import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Heart, MapPin, Package, ShieldCheck, Tag, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DEPARTMENTS } from '../data/commerce';
import type { CategoryFilter } from '../types/shop';
import type { DeliveryLocation } from '../utils/storage';

interface AllMenuDrawerProps {
  isOpen: boolean;
  location: DeliveryLocation;
  savedCount: number;
  orderCount: number;
  onClose: () => void;
  onSelectCategory: (category: CategoryFilter) => void;
  onSelectDeals: () => void;
  onOpenSaved: () => void;
  onOpenOrders: () => void;
  onOpenLocation: () => void;
  onScrollToServices: () => void;
}

export function AllMenuDrawer({
  isOpen,
  location,
  savedCount,
  orderCount,
  onClose,
  onSelectCategory,
  onSelectDeals,
  onOpenSaved,
  onOpenOrders,
  onOpenLocation,
  onScrollToServices,
}: AllMenuDrawerProps) {
  const { t, isRtl, num, deptName, cityLabel } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const ArrowIcon = isRtl ? ChevronLeft : ChevronRight;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start bg-black/55 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={t.browseBrand}
      onClick={onClose}
    >
      <div
        className="animate-drawer-left flex h-full w-full max-w-[340px] flex-col bg-white text-[#18201e] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-[#0e2a24] px-5 py-4 text-white">
          <span className="text-base font-bold">{t.browseBrand}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeMenu}
            className="rounded-lg p-1 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pb-8">
          <div className="border-b border-[#eceee9] py-2">
            <p className="px-5 py-2 text-xs font-bold text-[#0f6e5d]">{t.trending}</p>
            <button
              type="button"
              onClick={() => {
                onSelectDeals();
                onClose();
              }}
              className="flex w-full items-center justify-between px-5 py-2.5 text-sm text-[#18201e] hover:bg-[#f4f5f2]"
            >
              <span className="flex items-center gap-2.5">
                <Tag className="h-4 w-4 text-[#c94026]" aria-hidden="true" />
                {t.todaysDeals}
              </span>
              <ArrowIcon className="h-4 w-4 text-[#52605b]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                onClose();
              }}
              className="flex w-full items-center justify-between px-5 py-2.5 text-sm text-[#18201e] hover:bg-[#f4f5f2]"
            >
              <span>{t.allDepartments}</span>
              <ArrowIcon className="h-4 w-4 text-[#52605b]" aria-hidden="true" />
            </button>
          </div>

          <div className="border-b border-[#eceee9] py-2">
            <p className="px-5 py-2 text-xs font-bold text-[#0f6e5d]">{t.shopByDepartment}</p>
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept.name}
                type="button"
                onClick={() => {
                  onSelectCategory(dept.name);
                  onClose();
                }}
                className="flex w-full items-center justify-between px-5 py-2.5 text-sm text-[#18201e] hover:bg-[#f4f5f2]"
              >
                <span>{deptName(dept.name)}</span>
                <ArrowIcon className="h-4 w-4 text-[#52605b]" aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="py-2">
            <p className="px-5 py-2 text-xs font-bold text-[#0f6e5d]">{t.yourAccountServices}</p>
            <button
              type="button"
              onClick={() => {
                onOpenOrders();
                onClose();
              }}
              className="flex w-full items-center gap-2.5 px-5 py-2.5 text-sm text-[#18201e] hover:bg-[#f4f5f2]"
            >
              <Package className="h-4 w-4 text-[#52605b]" aria-hidden="true" />
              <span className="tabular-nums">
                {t.yourOrders} ({num(orderCount)})
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenSaved();
                onClose();
              }}
              className="flex w-full items-center gap-2.5 px-5 py-2.5 text-sm text-[#18201e] hover:bg-[#f4f5f2]"
            >
              <Heart className="h-4 w-4 text-[#52605b]" aria-hidden="true" />
              <span className="tabular-nums">
                {t.savedWishlist} ({num(savedCount)})
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenLocation();
                onClose();
              }}
              className="flex w-full items-center gap-2.5 px-5 py-2.5 text-sm text-[#18201e] hover:bg-[#f4f5f2]"
            >
              <MapPin className="h-4 w-4 text-[#52605b]" aria-hidden="true" />
              <span>
                {t.deliverTo}: {cityLabel(location.city)} {num(location.postalCode)}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                onScrollToServices();
                onClose();
              }}
              className="flex w-full items-center gap-2.5 px-5 py-2.5 text-sm text-[#18201e] hover:bg-[#f4f5f2]"
            >
              <ShieldCheck className="h-4 w-4 text-[#52605b]" aria-hidden="true" />
              <span>{t.fiveDeliverySevenPay}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
