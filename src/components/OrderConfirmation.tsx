import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Order } from '../types/shop';

interface OrderConfirmationProps {
  order: Order;
  onContinueShopping: () => void;
  onViewOrders: () => void;
}

export function OrderConfirmation({
  order,
  onContinueShopping,
  onViewOrders,
}: OrderConfirmationProps) {
  const {
    t,
    num,
    price,
    productNameById,
    deliveryNameById,
    paymentNameById,
    pickupLabel,
  } = useLanguage();

  return (
    <main className="mx-auto max-w-[820px] flex-1 px-4 py-8 sm:px-6">
      <div className="rounded-2xl border border-[#dfe3dd] bg-white p-6 sm:p-8">
        <div className="flex items-start gap-3 border-b border-[#eceee9] pb-5">
          <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-[#147a49]" aria-hidden="true" />
          <div>
            <h1 className="text-xl font-bold text-[#147a49] sm:text-2xl">{t.orderPlacedTitle}</h1>
            <p className="mt-1 text-xs text-[#31403b]">
              {t.orderNumberPrefix}{' '}
              <strong className="tabular-nums text-[#0e2a24]">#{num(order.orderNumber)}</strong> ·{' '}
              {t.confirmationSavedFor}{' '}
              <strong dir="ltr">{order.customer.email}</strong>
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl bg-[#f4f5f2] p-4 text-xs sm:grid-cols-3">
          <div>
            <p className="font-bold text-[#52605b]">{t.deliveryMethodLabel}</p>
            <p className="mt-0.5 font-semibold text-[#0e2a24]">
              {deliveryNameById(order.customer.deliveryMethodId, order.deliveryMethodName)}
            </p>
            <p className="mt-0.5 whitespace-nowrap text-[#147a49]">{order.estimatedDelivery}</p>
          </div>
          <div>
            <p className="font-bold text-[#52605b]">{t.destinationLabel}</p>
            <p className="mt-0.5 font-medium text-[#18201e]">
              {order.customer.deliveryMethodId === 'pickup'
                ? pickupLabel(order.customer.pickupLocation ?? '')
                : `${order.customer.address}, ${order.customer.city} ${num(order.customer.postalCode)}`}
            </p>
          </div>
          <div>
            <p className="font-bold text-[#52605b]">{t.paymentLabel}</p>
            <p className="mt-0.5 font-semibold text-[#0e2a24]">
              {paymentNameById(order.customer.paymentMethod, order.paymentMethodName)}
            </p>
            <p className="mt-0.5 text-[#52605b] tabular-nums">
              {t.totalCharged}{' '}
              <strong className="text-[#0e2a24]">{price(order.totalCents)}</strong>
            </p>
          </div>
        </div>

        <ul className="mt-5 divide-y divide-[#eceee9] text-xs">
          {order.items.map((item) => (
            <li key={`${item.productId}-${item.variantId}`} className="flex justify-between gap-4 py-3">
              <div>
                <p className="font-semibold text-[#18201e]">
                  {productNameById(item.productId, item.productName)}{' '}
                  <span className="font-normal text-[#52605b]">× {num(item.quantity)}</span>
                </p>
                <p className="text-[#52605b]">
                  {item.brand} · {item.variantName} · <span dir="ltr">SKU {item.sku}</span>
                </p>
              </div>
              <p className="shrink-0 font-bold text-[#0e2a24] tabular-nums">
                {price(item.lineTotalCents)}
              </p>
            </li>
          ))}
        </ul>

        <dl className="mt-4 space-y-1.5 border-t border-[#dfe3dd] pt-4 text-xs">
          <div className="flex justify-between text-[#52605b]">
            <dt>{t.itemsSubtotal}</dt>
            <dd className="tabular-nums text-[#18201e]">{price(order.subtotalCents)}</dd>
          </div>
          {order.discountCents > 0 && (
            <div className="flex justify-between text-[#147a49]">
              <dt>
                {t.promoSavings} ({order.promoCode})
              </dt>
              <dd className="tabular-nums">-{price(order.discountCents)}</dd>
            </div>
          )}
          {order.giftCardCreditCents > 0 && (
            <div className="flex justify-between text-[#147a49]">
              <dt>
                {t.giftCredit} ({order.giftCardCode})
              </dt>
              <dd className="tabular-nums">-{price(order.giftCardCreditCents)}</dd>
            </div>
          )}
          <div className="flex justify-between text-[#52605b]">
            <dt>{t.shippingHandling}</dt>
            <dd className="tabular-nums text-[#18201e]">
              {order.shippingCents === 0 ? t.free : price(order.shippingCents)}
            </dd>
          </div>
          {order.paymentFeeCents > 0 && (
            <div className="flex justify-between text-[#52605b]">
              <dt>{t.codFee}</dt>
              <dd className="tabular-nums text-[#18201e]">{price(order.paymentFeeCents)}</dd>
            </div>
          )}
          <div className="flex justify-between border-t border-[#eceee9] pt-2 text-sm font-bold text-[#c94026]">
            <dt>{t.orderTotal}</dt>
            <dd className="tabular-nums">{price(order.totalCents)}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onContinueShopping}
            className="min-h-[40px] rounded-xl bg-[#0f6e5d] px-6 text-xs font-bold text-white transition-colors hover:bg-[#0a5447]"
          >
            {t.continueShopping}
          </button>
          <button
            type="button"
            onClick={onViewOrders}
            className="min-h-[40px] rounded-xl border border-[#c2cbc5] bg-white px-5 text-xs font-semibold text-[#18201e] hover:bg-[#f4f5f2]"
          >
            {t.viewYourOrders}
          </button>
        </div>
      </div>
    </main>
  );
}
