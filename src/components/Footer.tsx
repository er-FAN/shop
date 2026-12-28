import { type FormEvent, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { DEPARTMENTS } from '../data/commerce';
import type { CategoryFilter } from '../types/shop';

interface FooterProps {
  orderCount: number;
  onSelectCategory: (category: CategoryFilter) => void;
  onOpenOrders: () => void;
  onToggleDeals: () => void;
  onScrollToServices: () => void;
}

export function Footer({
  orderCount,
  onSelectCategory,
  onOpenOrders,
  onToggleDeals,
  onScrollToServices,
}: FooterProps) {
  const { t, num, deptName, lang } = useLanguage();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus('error');
      return;
    }
    setStatus('subscribed');
    setEmail('');
  }

  return (
    <footer className="mt-auto text-white">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-full bg-[#1d4c42] py-3 text-center text-xs font-semibold text-white transition-colors hover:bg-[#245c50]"
      >
        {t.backToTop}
      </button>

      <div className="bg-[#143931]">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
          <div>
            <h3 className="text-sm font-bold text-white">{t.shopDepartments}</h3>
            <ul className="mt-3 space-y-1.5 text-xs text-[#d1e2dc]">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.name}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(dept.name)}
                    className="hover:text-[#8ad8c7] hover:underline"
                  >
                    {deptName(dept.name)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">{t.deliveryAndOrders}</h3>
            <ul className="mt-3 space-y-1.5 text-xs text-[#d1e2dc]">
              <li>
                <button
                  type="button"
                  onClick={onOpenOrders}
                  className="hover:text-[#8ad8c7] hover:underline tabular-nums"
                >
                  {t.yourOrdersHistory} ({num(orderCount)})
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onToggleDeals}
                  className="hover:text-[#8ad8c7] hover:underline"
                >
                  {t.todaysFlagshipDeals}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onScrollToServices}
                  className="hover:text-[#8ad8c7] hover:underline"
                >
                  {t.compareDeliveryPayment}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">{t.promoAndGiftTitle}</h3>
            <ul className="mt-3 space-y-1.5 text-xs text-[#d1e2dc]">
              <li>
                <strong className="text-[#8ad8c7]" dir="ltr">
                  WELCOME10
                </strong>{' '}
                — {lang === 'fa' ? '۱۰٪ تخفیف روی همه سفارش‌ها' : '10% off any order'}
              </li>
              <li>
                <strong className="text-[#8ad8c7]" dir="ltr">
                  GRAND20
                </strong>{' '}
                — {lang === 'fa' ? '۲۰٪ تخفیف بالای ۳۰۰ دلار' : '20% off orders $300+'}
              </li>
              <li>
                <strong className="text-[#8ad8c7]" dir="ltr">
                  STUDIO15
                </strong>{' '}
                — {lang === 'fa' ? '۱۵٪ تخفیف بالای ۲۵۰ دلار' : '15% off orders $250+'}
              </li>
              <li>
                <strong className="text-[#8ad8c7]" dir="ltr">
                  GIFT50
                </strong>{' '}
                — {lang === 'fa' ? '۵۰ دلار اعتبار هدیه' : '$50 gift voucher'}
              </li>
              <li>
                <strong className="text-[#8ad8c7]" dir="ltr">
                  EMP100
                </strong>{' '}
                — {lang === 'fa' ? '۱۰۰ دلار اعتبار هدیه' : '$100 gift voucher'}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">
              {lang === 'fa' ? 'خبرنامه تخفیف‌ها' : 'Deal Alerts'}
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#d1e2dc]">{t.footerBlurb}</p>
            <form onSubmit={handleSubmit} className="mt-3 flex gap-1.5" noValidate>
              <label htmlFor="footer-email" className="sr-only">
                {t.emailAddress}
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder={lang === 'fa' ? 'ایمیل خود را وارد کنید' : 'Enter your email'}
                className="h-9 min-w-0 flex-1 rounded-lg bg-white px-3 text-xs text-[#18201e] placeholder:text-[#66736e] focus:outline-none focus:ring-2 focus:ring-[#5fd1b8]"
              />
              <button
                type="submit"
                className="h-9 shrink-0 rounded-lg bg-[#0f6e5d] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#148671]"
              >
                {lang === 'fa' ? 'عضویت' : 'Subscribe'}
              </button>
            </form>
            {status === 'error' && (
              <p className="mt-1.5 text-[11px] text-[#f3a683]">{t.errEmail}</p>
            )}
            {status === 'subscribed' && (
              <p className="mt-1.5 text-[11px] text-[#8ad8c7]">
                {lang === 'fa'
                  ? 'با موفقیت در خبرنامه عضو شدید.'
                  : 'Subscribed to daily deal alerts.'}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-[#0e2a24] py-5 text-center text-[11px] text-[#b4ccc5]">
        <p className="text-sm font-bold text-white">
          {t.brandName} · <span className="font-normal text-[#8ad8c7]">{t.brandTagline}</span>
        </p>
        <p className="mt-1">{t.footerNote}</p>
      </div>
    </footer>
  );
}
