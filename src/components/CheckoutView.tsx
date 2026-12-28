import { type FormEvent, useState } from 'react';
import { ArrowLeft, ArrowRight, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  DELIVERY_METHODS,
  DELIVERY_TIME_SLOTS,
  PAYMENT_METHODS,
  PICKUP_LOCATIONS,
} from '../data/commerce';
import type {
  CartItem,
  CheckoutErrors,
  CheckoutFormValues,
  DeliveryMethodId,
  PaymentMethod,
  Product,
} from '../types/shop';
import {
  calculateCartTotals,
  getProductVariant,
  getUnitPriceCents,
  validateCheckoutForm,
} from '../utils/shopLogic';
import type { DeliveryLocation } from '../utils/storage';

interface CheckoutViewProps {
  cart: CartItem[];
  products: Product[];
  appliedPromoCode: string | null;
  appliedGiftCardCode: string | null;
  initialDeliveryId: DeliveryMethodId;
  location: DeliveryLocation;
  onChangeDelivery: (id: DeliveryMethodId) => void;
  onBackToShop: () => void;
  onSubmitOrder: (values: CheckoutFormValues) => void;
}

export function CheckoutView({
  cart,
  products,
  appliedPromoCode,
  appliedGiftCardCode,
  initialDeliveryId,
  location,
  onChangeDelivery,
  onBackToShop,
  onSubmitOrder,
}: CheckoutViewProps) {
  const {
    t,
    isRtl,
    num,
    price,
    productName,
    deliveryInfo,
    paymentInfo,
    pickupLabel,
    timeSlotLabel,
  } = useLanguage();
  const defaultDate = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);

  const [values, setValues] = useState<CheckoutFormValues>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: location.city,
    postalCode: location.postalCode,
    deliveryMethodId: initialDeliveryId,
    pickupLocation: PICKUP_LOCATIONS[0],
    preferredDeliveryDate: defaultDate,
    preferredTimeSlot: DELIVERY_TIME_SLOTS[0],
    deliveryNotes: '',
    paymentMethod: 'card',
    cardHolder: '',
    cardLastFour: '',
    cardExpiry: '',
    paypalEmail: '',
    bankReference: '',
    giftCardCode: appliedGiftCardCode ?? '',
  });
  const [errors, setErrors] = useState<CheckoutErrors>({});

  const effectiveGiftCard =
    values.paymentMethod === 'gift-card' && values.giftCardCode
      ? values.giftCardCode
      : appliedGiftCardCode;

  const liveTotals = calculateCartTotals(
    cart,
    products,
    appliedPromoCode,
    values.deliveryMethodId,
    values.paymentMethod,
    effectiveGiftCard
  );

  function updateField<K extends keyof CheckoutFormValues>(
    field: K,
    nextValue: CheckoutFormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field === 'deliveryMethodId') {
      onChangeDelivery(nextValue as DeliveryMethodId);
    }
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateCheckoutForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmitOrder(values);
  }

  const requiresAddress = !liveTotals.deliveryMethod.requiresPickupLocation;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const itemWord = liveTotals.itemCount === 1 ? t.itemSingular : t.itemPlural;

  return (
    <main className="min-h-screen bg-[#f4f5f2] text-[#18201e]">
      <div className="border-b border-[#dfe3dd] bg-white">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-4 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f6e5d] hover:text-[#c94026] hover:underline"
          >
            <BackArrow className="h-4 w-4" aria-hidden="true" />
            {t.returnToMarketplace}
          </button>
          <h1 className="text-lg font-bold text-[#0e2a24] sm:text-xl tabular-nums">
            {t.checkoutTitle} ({num(liveTotals.itemCount)} {itemWord})
          </h1>
          <Lock className="h-4 w-4 text-[#52605b]" aria-hidden="true" />
        </div>
      </div>

      <div className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6">
        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {/* 1. Contact */}
            <section className="rounded-2xl border border-[#dfe3dd] bg-white p-5">
              <h2 className="text-base font-bold text-[#0e2a24]">{t.stepContact}</h2>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-fullName" className="block text-xs font-semibold">
                    {t.fullName}
                  </label>
                  <input
                    id="checkout-fullName"
                    type="text"
                    autoComplete="name"
                    value={values.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className="mt-1 h-9 w-full rounded-lg border border-[#c2cbc5] bg-white px-3 text-sm focus:border-[#0f6e5d] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#c94026]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-email" className="block text-xs font-semibold">
                    {t.emailAddress}
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="mt-1 h-9 w-full rounded-lg border border-[#c2cbc5] bg-white px-3 text-sm focus:border-[#0f6e5d] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#c94026]">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="checkout-phone" className="block text-xs font-semibold">
                    {t.phoneNumber}
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    dir="ltr"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="mt-1 h-9 w-full rounded-lg border border-[#c2cbc5] bg-white px-3 text-sm focus:border-[#0f6e5d] focus:outline-none"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-[#c94026]">{errors.phone}</p>}
                </div>
              </div>
            </section>

            {/* 2. Delivery */}
            <section className="rounded-2xl border border-[#dfe3dd] bg-white p-5">
              <h2 className="text-base font-bold text-[#0e2a24]">{t.stepDelivery}</h2>
              <div className="mt-3 space-y-2">
                {DELIVERY_METHODS.map((method) => {
                  const info = deliveryInfo(method);
                  const selected = values.deliveryMethodId === method.id;
                  const freeByThreshold =
                    method.freeThresholdCents !== undefined &&
                    liveTotals.subtotalCents - liveTotals.discountCents >=
                      method.freeThresholdCents;
                  const priceLabel =
                    method.feeCents === 0 || freeByThreshold
                      ? t.free
                      : price(method.feeCents);

                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => updateField('deliveryMethodId', method.id)}
                      aria-pressed={selected}
                      className={`flex w-full items-start justify-between gap-4 rounded-xl border p-3.5 text-start transition-colors ${
                        selected
                          ? 'border-[#0f6e5d] bg-[#e6f3f0] ring-1 ring-[#0f6e5d]'
                          : 'border-[#dfe3dd] bg-white hover:border-[#0f6e5d]'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-bold text-[#0e2a24]">
                          {info.name}{' '}
                          <span className="font-medium text-[#147a49]">· {info.window}</span>
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#52605b]">{info.description}</p>
                      </div>
                      <span className="shrink-0 text-xs font-bold text-[#0e2a24] tabular-nums">
                        {priceLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {liveTotals.deliveryMethod.requiresPickupLocation && (
                <div className="mt-4">
                  <label htmlFor="checkout-pickup" className="block text-xs font-semibold">
                    {t.pickupLocationLabel}
                  </label>
                  <select
                    id="checkout-pickup"
                    value={values.pickupLocation ?? ''}
                    onChange={(e) => updateField('pickupLocation', e.target.value)}
                    className="mt-1 h-9 w-full rounded-lg border border-[#c2cbc5] bg-[#f4f5f2] px-3 text-xs focus:border-[#0f6e5d] focus:outline-none"
                  >
                    {PICKUP_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {pickupLabel(loc)}
                      </option>
                    ))}
                  </select>
                  {errors.pickupLocation && (
                    <p className="mt-1 text-xs text-[#c94026]">{errors.pickupLocation}</p>
                  )}
                </div>
              )}

              {liveTotals.deliveryMethod.requiresSchedule && (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="checkout-date" className="block text-xs font-semibold">
                      {t.preferredDate}
                    </label>
                    <input
                      id="checkout-date"
                      type="date"
                      value={values.preferredDeliveryDate ?? ''}
                      onChange={(e) => updateField('preferredDeliveryDate', e.target.value)}
                      className="mt-1 h-9 w-full rounded-lg border border-[#c2cbc5] bg-white px-3 text-xs"
                    />
                    {errors.preferredDeliveryDate && (
                      <p className="mt-1 text-xs text-[#c94026]">{errors.preferredDeliveryDate}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="checkout-slot" className="block text-xs font-semibold">
                      {t.timeWindow}
                    </label>
                    <select
                      id="checkout-slot"
                      value={values.preferredTimeSlot ?? ''}
                      onChange={(e) => updateField('preferredTimeSlot', e.target.value)}
                      className="mt-1 h-9 w-full rounded-lg border border-[#c2cbc5] bg-white px-3 text-xs"
                    >
                      {DELIVERY_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {timeSlotLabel(slot)}
                        </option>
                      ))}
                    </select>
                    {errors.preferredTimeSlot && (
                      <p className="mt-1 text-xs text-[#c94026]">{errors.preferredTimeSlot}</p>
                    )}
                  </div>
                </div>
              )}

              {requiresAddress && (
                <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#eceee9] pt-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="checkout-address" className="block text-xs font-semibold">
                      {t.streetAddress}
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      autoComplete="street-address"
                      value={values.address}
                      onChange={(e) => updateField('address', e.target.value)}
                      className="mt-1 h-9 w-full rounded-lg border border-[#c2cbc5] bg-white px-3 text-sm focus:border-[#0f6e5d] focus:outline-none"
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs text-[#c94026]">{errors.address}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="checkout-city" className="block text-xs font-semibold">
                      {t.cityLabel}
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      autoComplete="address-level2"
                      value={values.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      className="mt-1 h-9 w-full rounded-lg border border-[#c2cbc5] bg-white px-3 text-sm focus:border-[#0f6e5d] focus:outline-none"
                    />
                    {errors.city && <p className="mt-1 text-xs text-[#c94026]">{errors.city}</p>}
                  </div>
                  <div>
                    <label htmlFor="checkout-postalCode" className="block text-xs font-semibold">
                      {t.postalLabel}
                    </label>
                    <input
                      id="checkout-postalCode"
                      type="text"
                      autoComplete="postal-code"
                      value={values.postalCode}
                      onChange={(e) => updateField('postalCode', e.target.value)}
                      className="mt-1 h-9 w-full rounded-lg border border-[#c2cbc5] bg-white px-3 text-sm focus:border-[#0f6e5d] focus:outline-none"
                    />
                    {errors.postalCode && (
                      <p className="mt-1 text-xs text-[#c94026]">{errors.postalCode}</p>
                    )}
                  </div>
                </div>
              )}
            </section>

            {/* 3. Payment */}
            <section className="rounded-2xl border border-[#dfe3dd] bg-white p-5">
              <h2 className="text-base font-bold text-[#0e2a24]">{t.stepPayment}</h2>
              <p className="mt-0.5 text-[11px] text-[#52605b]">{t.demoPaymentNotice}</p>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {PAYMENT_METHODS.map((option) => {
                  const info = paymentInfo(option);
                  const selected = values.paymentMethod === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => updateField('paymentMethod', option.id as PaymentMethod)}
                      aria-pressed={selected}
                      className={`rounded-xl border p-3 text-start transition-colors last:sm:col-span-2 ${
                        selected
                          ? 'border-[#0f6e5d] bg-[#e6f3f0] ring-1 ring-[#0f6e5d]'
                          : 'border-[#dfe3dd] bg-white hover:border-[#0f6e5d]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-bold text-[#0e2a24]">{info.name}</p>
                        {option.extraFeeCents && (
                          <span className="shrink-0 text-[11px] font-bold text-[#c94026] tabular-nums">
                            +{price(option.extraFeeCents)}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#52605b]">{info.description}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-[#dfe3dd] bg-[#f4f5f2] p-4">
                {values.paymentMethod === 'card' && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-cardHolder" className="block text-xs font-semibold">
                        {t.cardHolderName}
                      </label>
                      <input
                        id="checkout-cardHolder"
                        type="text"
                        value={values.cardHolder ?? ''}
                        onChange={(e) => updateField('cardHolder', e.target.value)}
                        className="mt-1 h-9 w-full rounded-lg border border-[#c2cbc5] bg-white px-3 text-sm"
                      />
                      {errors.cardHolder && (
                        <p className="mt-1 text-xs text-[#c94026]">{errors.cardHolder}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="checkout-cardLastFour" className="block text-xs font-semibold">
                        {t.last4Digits}
                      </label>
                      <input
                        id="checkout-cardLastFour"
                        type="text"
                        dir="ltr"
                        inputMode="numeric"
                        maxLength={4}
                        placeholder="4242"
                        value={values.cardLastFour ?? ''}
                        onChange={(e) =>
                          updateField('cardLastFour', e.target.value.replace(/\D/g, '').slice(0, 4))
                        }
                        className="mt-1 h-9 w-full rounded-lg border border-[#c2cbc5] bg-white px-3 text-sm tabular-nums"
                      />
                      {errors.cardLastFour && (
                        <p className="mt-1 text-xs text-[#c94026]">{errors.cardLastFour}</p>
                      )}
                    </div>
                  </div>
                )}

                {values.paymentMethod === 'paypal' && (
                  <div>
                    <label htmlFor="checkout-paypalEmail" className="block text-xs font-semibold">
                      {t.paypalEmail}
                    </label>
                    <input
                      id="checkout-paypalEmail"
                      type="email"
                      dir="ltr"
                      value={values.paypalEmail ?? ''}
                      onChange={(e) => updateField('paypalEmail', e.target.value)}
                      placeholder="you@paypal-account.com"
                      className="mt-1 h-9 w-full max-w-sm rounded-lg border border-[#c2cbc5] bg-white px-3 text-sm"
                    />
                    {errors.paypalEmail && (
                      <p className="mt-1 text-xs text-[#c94026]">{errors.paypalEmail}</p>
                    )}
                  </div>
                )}

                {values.paymentMethod === 'apple-pay' && (
                  <p className="text-xs leading-relaxed text-[#31403b]">{t.applePayNotice}</p>
                )}

                {values.paymentMethod === 'bnpl' && (
                  <div className="space-y-2 text-xs">
                    <p className="font-bold text-[#0f6e5d]">
                      {t.bnplNoticePrefix}{' '}
                      <span className="tabular-nums">
                        {price(liveTotals.bnplInstallmentCents)}
                      </span>
                    </p>
                    <div className="grid grid-cols-4 gap-2 text-center text-[11px]">
                      {t.bnplWeeks.map((label) => (
                        <div key={label} className="rounded-lg border border-[#dfe3dd] bg-white p-2">
                          <p className="text-[#52605b]">{label}</p>
                          <p className="font-bold tabular-nums text-[#0e2a24]">
                            {price(liveTotals.bnplInstallmentCents)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {values.paymentMethod === 'bank-transfer' && (
                  <div className="space-y-2 text-xs">
                    <p className="text-[#31403b]">{t.bankIbanNote}</p>
                    <div>
                      <label htmlFor="checkout-bankRef" className="block font-semibold">
                        {t.bankRefLabel}
                      </label>
                      <input
                        id="checkout-bankRef"
                        type="text"
                        value={values.bankReference ?? ''}
                        onChange={(e) => updateField('bankReference', e.target.value)}
                        placeholder="WIRE-9482"
                        className="mt-1 h-9 w-full max-w-sm rounded-lg border border-[#c2cbc5] bg-white px-3 text-sm"
                      />
                      {errors.bankReference && (
                        <p className="mt-1 text-xs text-[#c94026]">{errors.bankReference}</p>
                      )}
                    </div>
                  </div>
                )}

                {values.paymentMethod === 'cod' && (
                  <p className="text-xs leading-relaxed text-[#31403b]">{t.codNote}</p>
                )}

                {values.paymentMethod === 'gift-card' && (
                  <div>
                    <label htmlFor="checkout-giftCard" className="block text-xs font-semibold">
                      {t.giftCardLabel}
                    </label>
                    <input
                      id="checkout-giftCard"
                      type="text"
                      dir="ltr"
                      value={values.giftCardCode ?? ''}
                      onChange={(e) => updateField('giftCardCode', e.target.value)}
                      placeholder="GIFT50"
                      className="mt-1 h-9 w-full max-w-xs rounded-lg border border-[#c2cbc5] bg-white px-3 text-sm uppercase"
                    />
                    {errors.giftCardCode && (
                      <p className="mt-1 text-xs text-[#c94026]">{errors.giftCardCode}</p>
                    )}
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Sticky Summary */}
          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-[#dfe3dd] bg-white p-5 lg:sticky lg:top-28">
              <button
                type="submit"
                className="min-h-[42px] w-full rounded-xl bg-[#0f6e5d] px-5 text-xs font-bold text-white transition-colors hover:bg-[#0a5447]"
              >
                {t.placeOrder} · {price(liveTotals.totalCents)}
              </button>
              <p className="mt-2 border-b border-[#eceee9] pb-3 text-center text-[11px] text-[#52605b]">
                {t.demoCheckoutNote}
              </p>

              <h2 className="mt-3 text-sm font-bold text-[#0e2a24]">{t.orderSummary}</h2>
              <dl className="mt-2 space-y-1.5 text-xs">
                <div className="flex justify-between text-[#52605b]">
                  <dt>
                    {t.itemsLabel} ({num(liveTotals.itemCount)}):
                  </dt>
                  <dd className="tabular-nums text-[#18201e]">
                    {price(liveTotals.subtotalCents)}
                  </dd>
                </div>
                {liveTotals.discountCents > 0 && (
                  <div className="flex justify-between text-[#147a49]">
                    <dt>
                      {t.promoSavings} ({liveTotals.appliedPromo?.code}):
                    </dt>
                    <dd className="tabular-nums">-{price(liveTotals.discountCents)}</dd>
                  </div>
                )}
                {liveTotals.giftCardCreditCents > 0 && (
                  <div className="flex justify-between text-[#147a49]">
                    <dt>
                      {t.giftCredit} ({liveTotals.appliedGiftCard?.code}):
                    </dt>
                    <dd className="tabular-nums">-{price(liveTotals.giftCardCreditCents)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-[#52605b]">
                  <dt>{deliveryInfo(liveTotals.deliveryMethod).name}:</dt>
                  <dd className="tabular-nums text-[#18201e]">
                    {liveTotals.shippingCents === 0 ? t.free : price(liveTotals.shippingCents)}
                  </dd>
                </div>
                {liveTotals.paymentFeeCents > 0 && (
                  <div className="flex justify-between text-[#52605b]">
                    <dt>
                      {paymentInfo(liveTotals.paymentMethod).shortLabel} {t.feeSuffix}:
                    </dt>
                    <dd className="tabular-nums text-[#18201e]">
                      +{price(liveTotals.paymentFeeCents)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#dfe3dd] pt-2.5 text-base font-bold text-[#c94026]">
                  <dt>{t.orderTotal}:</dt>
                  <dd className="tabular-nums">{price(liveTotals.totalCents)}</dd>
                </div>
              </dl>

              <p className="mt-2 text-[11px] text-[#52605b]">
                {t.payingWith}{' '}
                <strong className="text-[#0e2a24]">
                  {paymentInfo(liveTotals.paymentMethod).name}
                </strong>
              </p>

              <ul className="mt-4 divide-y divide-[#eceee9] border-t border-[#eceee9] text-[11px]">
                {cart.map((item) => {
                  const product = products.find((p) => p.id === item.productId);
                  if (!product) return null;
                  const variant = getProductVariant(product, item.variantId);
                  const unitPrice = getUnitPriceCents(product, variant);
                  return (
                    <li
                      key={`${item.productId}-${item.variantId}`}
                      className="flex justify-between gap-2 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#18201e]">
                          {productName(product)} × {num(item.quantity)}
                        </p>
                        <p className="text-[#52605b]">{variant.name}</p>
                      </div>
                      <span className="shrink-0 font-bold tabular-nums text-[#0e2a24]">
                        {price(unitPrice * item.quantity)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
}
