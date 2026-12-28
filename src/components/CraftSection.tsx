import { CreditCard, Truck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DELIVERY_METHODS, PAYMENT_METHODS } from '../data/commerce';

export function CraftSection() {
  const { t, price, deliveryInfo, paymentInfo } = useLanguage();

  return (
    <section
      id="craft-section"
      className="scroll-mt-28 mx-auto max-w-[1500px] px-3 pb-10 pt-2 sm:px-5"
    >
      <div className="rounded-2xl border border-[#dfe3dd] bg-white p-5 sm:p-7">
        <div className="border-b border-[#eceee9] pb-4">
          <h2 className="text-xl font-bold text-[#0e2a24]">{t.servicesHeading}</h2>
          <p className="mt-1 text-xs text-[#52605b]">{t.servicesSubtitle}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#0e2a24]">
              <Truck className="h-4 w-4 text-[#0f6e5d]" aria-hidden="true" />
              {t.fiveDeliveryHeading}
            </h3>
            <ul className="mt-3 divide-y divide-[#eceee9] overflow-hidden rounded-xl border border-[#dfe3dd]">
              {DELIVERY_METHODS.map((method) => {
                const info = deliveryInfo(method);
                return (
                  <li
                    key={method.id}
                    className="flex items-start justify-between gap-4 px-4 py-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#18201e]">{info.name}</p>
                      <p className="mt-0.5 text-[#52605b]">{info.description}</p>
                    </div>
                    <div className="shrink-0 text-end tabular-nums">
                      <p className="font-bold text-[#0e2a24]">
                        {method.feeCents === 0 ? t.free : price(method.feeCents)}
                      </p>
                      <p className="text-[11px] font-medium text-[#147a49]">{info.window}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#0e2a24]">
              <CreditCard className="h-4 w-4 text-[#0f6e5d]" aria-hidden="true" />
              {t.sevenPaymentHeading}
            </h3>
            <ul className="mt-3 divide-y divide-[#eceee9] overflow-hidden rounded-xl border border-[#dfe3dd]">
              {PAYMENT_METHODS.map((payment) => {
                const info = paymentInfo(payment);
                return (
                  <li
                    key={payment.id}
                    className="flex items-start justify-between gap-4 px-4 py-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#18201e]">{info.name}</p>
                      <p className="mt-0.5 text-[#52605b]">{info.description}</p>
                    </div>
                    <span className="shrink-0 font-semibold text-[#147a49] tabular-nums">
                      {payment.extraFeeCents ? `+${price(payment.extraFeeCents)}` : t.noFee}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
