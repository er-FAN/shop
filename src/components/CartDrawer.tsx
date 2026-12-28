import { type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DELIVERY_METHODS, FREE_SHIPPING_THRESHOLD_CENTS } from '../data/commerce';
import type { CartItem, CartTotals, DeliveryMethodId, Product } from '../types/shop';
import {
  getProductVariant,
  getUnitPriceCents,
  resolveGiftCardCode,
  resolvePromoCode,
} from '../utils/shopLogic';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  products: Product[];
  totals: CartTotals;
  appliedPromoCode: string | null;
  appliedGiftCardCode: string | null;
  selectedDeliveryId: DeliveryMethodId;
  onChangeDelivery: (id: DeliveryMethodId) => void;
  onClose: () => void;
  onUpdateQuantity: (productId: string, variantId: string, nextQuantity: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onApplyPromo: (code: string | null) => void;
  onApplyGiftCard: (code: string | null) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  cart,
  products,
  totals,
  appliedPromoCode,
  appliedGiftCardCode,
  selectedDeliveryId,
  onChangeDelivery,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onApplyGiftCard,
  onProceedToCheckout,
}: CartDrawerProps) {
  const { t, num, price, productName, deliveryInfo, promoLabel } = useLanguage();
  const [promoInput, setPromoInput] = useState(appliedPromoCode ?? '');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [giftInput, setGiftInput] = useState(appliedGiftCardCode ?? '');
  const [giftError, setGiftError] = useState<string | null>(null);

  useEffect(() => {
    setPromoInput(appliedPromoCode ?? '');
  }, [appliedPromoCode]);

  useEffect(() => {
    setGiftInput(appliedGiftCardCode ?? '');
  }, [appliedGiftCardCode]);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const shippingProgressPct = Math.min(
    100,
    Math.round(
      ((totals.subtotalCents - totals.discountCents) / FREE_SHIPPING_THRESHOLD_CENTS) * 100
    )
  );

  function handlePromoSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = resolvePromoCode(promoInput, totals.subtotalCents);
    if (!result.promo) {
      setPromoError(result.error ?? t.errPromoInvalid);
      return;
    }
    setPromoError(null);
    onApplyPromo(result.promo.code);
  }

  function handleGiftSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = resolveGiftCardCode(giftInput);
    if (!result.giftCard) {
      setGiftError(result.error ?? t.errGiftInvalid);
      return;
    }
    setGiftError(null);
    onApplyGiftCard(result.giftCard.code);
  }

  const itemWord = totals.itemCount === 1 ? t.itemSingular : t.itemPlural;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={t.shoppingCart}
      onClick={onClose}
    >
      <div
        className="animate-drawer-in flex h-full w-full max-w-[440px] flex-col bg-white text-[#18201e] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-[#0e2a24] px-5 py-4 text-white">
          <h2 className="text-base font-bold">
            {t.shoppingCart}{' '}
            <span className="font-normal text-[#9ec4ba] tabular-nums">
              ({num(totals.itemCount)} {itemWord})
            </span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeCart}
            className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="text-lg font-bold text-[#0e2a24]">{t.cartEmptyTitle}</p>
            <p className="mt-1.5 max-w-[30ch] text-xs text-[#52605b]">{t.cartEmptyDesc}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 min-h-[40px] rounded-xl bg-[#0f6e5d] px-6 text-xs font-bold text-white transition-colors hover:bg-[#0a5447]"
            >
              {t.continueShopping}
            </button>
          </div>
        ) : (
          <>
            <div className="border-b border-[#eceee9] bg-[#f4f5f2] px-5 py-3 text-xs">
              {totals.freeShippingRemainingCents === 0 ? (
                <p className="flex items-center gap-1.5 font-semibold text-[#147a49]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {t.freeShippingQualified}
                </p>
              ) : (
                <p className="text-[#31403b]">
                  {t.addMorePrefix}{' '}
                  <strong className="text-[#0e2a24] tabular-nums">
                    {price(totals.freeShippingRemainingCents)}
                  </strong>{' '}
                  {t.addMoreSuffix}
                </p>
              )}
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#d8ddd7]">
                <div
                  className="h-full bg-[#147a49] transition-all duration-300"
                  style={{ width: `${Math.max(4, shippingProgressPct)}%` }}
                />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-[#eceee9] overflow-y-auto px-5">
              {cart.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                const variant = getProductVariant(product, item.variantId);
                const unitPriceCents = getUnitPriceCents(product, variant);
                const displayName = productName(product);

                return (
                  <li key={`${item.productId}-${item.variantId}`} className="flex gap-3 py-4">
                    <ProductVisual
                      product={product}
                      accentHex={variant.swatchHex}
                      className="h-20 w-24 shrink-0 rounded-lg border border-[#dfe3dd] bg-[#f4f5f2]"
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="line-clamp-2 text-xs font-semibold text-[#18201e]">
                            {displayName}
                          </h3>
                          <p className="mt-0.5 text-[11px] text-[#52605b]">{variant.name}</p>
                          <p className="text-[11px] font-medium text-[#147a49]">{t.inStock}</p>
                        </div>
                        <p className="shrink-0 text-sm font-bold text-[#0e2a24] tabular-nums">
                          {price(unitPriceCents * item.quantity)}
                        </p>
                      </div>

                      <div className="mt-2 flex items-center gap-3">
                        <div className="inline-flex h-7 items-center rounded-lg border border-[#dfe3dd] bg-[#f4f5f2]">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(product.id, variant.id, item.quantity - 1)
                            }
                            aria-label={`- ${displayName}`}
                            className="flex h-full w-7 items-center justify-center text-[#18201e] hover:text-[#0f6e5d]"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold tabular-nums">
                            {num(item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(product.id, variant.id, item.quantity + 1)
                            }
                            disabled={item.quantity >= variant.stock}
                            aria-label={`+ ${displayName}`}
                            className="flex h-full w-7 items-center justify-center text-[#18201e] hover:text-[#0f6e5d] disabled:opacity-40"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id, variant.id)}
                          aria-label={`${t.deleteItem} ${displayName}`}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0f6e5d] hover:text-[#c94026] hover:underline"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                          {t.deleteItem}
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-3 border-t border-[#dfe3dd] bg-[#f4f5f2] px-5 py-4">
              <div>
                <label
                  htmlFor="cart-delivery-select"
                  className="block text-[11px] font-bold text-[#0e2a24]"
                >
                  {t.deliveryPreview}
                </label>
                <select
                  id="cart-delivery-select"
                  value={selectedDeliveryId}
                  onChange={(e) => onChangeDelivery(e.target.value as DeliveryMethodId)}
                  className="mt-1 h-9 w-full rounded-lg border border-[#c2cbc5] bg-white px-2.5 text-xs text-[#18201e] focus:border-[#0f6e5d] focus:outline-none"
                >
                  {DELIVERY_METHODS.map((m) => {
                    const info = deliveryInfo(m);
                    const isFree =
                      m.feeCents === 0 ||
                      (m.id === 'standard' && totals.freeShippingRemainingCents === 0);
                    return (
                      <option key={m.id} value={m.id}>
                        {info.name} ({info.window}) — {isFree ? t.free : price(m.feeCents)}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <form onSubmit={handlePromoSubmit} className="flex gap-1.5">
                  <label htmlFor="promo-code-input" className="sr-only">
                    {t.promoPlaceholder}
                  </label>
                  <input
                    id="promo-code-input"
                    type="text"
                    dir="ltr"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      if (promoError) setPromoError(null);
                    }}
                    placeholder={t.promoPlaceholder}
                    className="h-8 flex-1 rounded-lg border border-[#c2cbc5] bg-white px-2.5 text-xs focus:border-[#0f6e5d] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-8 rounded-lg border border-[#c2cbc5] bg-white px-3 text-xs font-semibold text-[#18201e] hover:bg-[#eceee9]"
                  >
                    {t.apply}
                  </button>
                </form>
                {promoError && <p className="text-[11px] text-[#c94026]">{promoError}</p>}
                {totals.appliedPromo && (
                  <div className="flex items-center justify-between text-[11px] text-[#147a49]">
                    <span>
                      <strong dir="ltr">{totals.appliedPromo.code}</strong>:{' '}
                      {promoLabel(totals.appliedPromo.code, totals.appliedPromo.label)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onApplyPromo(null);
                        setPromoInput('');
                      }}
                      className="font-semibold text-[#0f6e5d] underline"
                    >
                      {t.remove}
                    </button>
                  </div>
                )}

                <form onSubmit={handleGiftSubmit} className="flex gap-1.5">
                  <label htmlFor="gift-code-input" className="sr-only">
                    {t.giftPlaceholder}
                  </label>
                  <input
                    id="gift-code-input"
                    type="text"
                    dir="ltr"
                    value={giftInput}
                    onChange={(e) => {
                      setGiftInput(e.target.value);
                      if (giftError) setGiftError(null);
                    }}
                    placeholder={t.giftPlaceholder}
                    className="h-8 flex-1 rounded-lg border border-[#c2cbc5] bg-white px-2.5 text-xs focus:border-[#0f6e5d] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-8 rounded-lg border border-[#c2cbc5] bg-white px-3 text-xs font-semibold text-[#18201e] hover:bg-[#eceee9]"
                  >
                    {t.redeem}
                  </button>
                </form>
                {giftError && <p className="text-[11px] text-[#c94026]">{giftError}</p>}
                {totals.appliedGiftCard && (
                  <div className="flex items-center justify-between text-[11px] text-[#147a49]">
                    <span>
                      <strong dir="ltr">{totals.appliedGiftCard.code}</strong>: -
                      {price(totals.giftCardCreditCents)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onApplyGiftCard(null);
                        setGiftInput('');
                      }}
                      className="font-semibold text-[#0f6e5d] underline"
                    >
                      {t.remove}
                    </button>
                  </div>
                )}
              </div>

              <dl className="space-y-1.5 border-t border-[#dfe3dd] pt-3 text-xs">
                <div className="flex justify-between text-[#52605b]">
                  <dt>
                    {t.subtotal} ({num(totals.itemCount)} {itemWord})
                  </dt>
                  <dd className="tabular-nums text-[#18201e]">{price(totals.subtotalCents)}</dd>
                </div>
                {totals.discountCents > 0 && (
                  <div className="flex justify-between text-[#147a49]">
                    <dt>{t.promoSavings}</dt>
                    <dd className="tabular-nums">-{price(totals.discountCents)}</dd>
                  </div>
                )}
                {totals.giftCardCreditCents > 0 && (
                  <div className="flex justify-between text-[#147a49]">
                    <dt>{t.giftCredit}</dt>
                    <dd className="tabular-nums">-{price(totals.giftCardCreditCents)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-[#52605b]">
                  <dt>{deliveryInfo(totals.deliveryMethod).name}</dt>
                  <dd className="tabular-nums text-[#18201e]">
                    {totals.shippingCents === 0 ? t.free : price(totals.shippingCents)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#dfe3dd] pt-2 text-base font-bold text-[#0e2a24]">
                  <dt>{t.estimatedTotal}</dt>
                  <dd className="tabular-nums">{price(totals.totalCents)}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={onProceedToCheckout}
                className="min-h-[42px] w-full rounded-xl bg-[#0f6e5d] px-5 text-sm font-bold text-white transition-colors hover:bg-[#0a5447]"
              >
                {t.proceedToCheckout} ({num(totals.itemCount)})
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
