import { useEffect, useState } from 'react';
import {
  Check,
  CreditCard,
  Heart,
  Lock,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DELIVERY_METHODS, PAYMENT_METHODS } from '../data/commerce';
import type { Product } from '../types/shop';
import { getLocalizedPriceParts } from '../utils/i18n';
import { getDiscountPercent, getUnitPriceCents } from '../utils/shopLogic';
import type { DeliveryLocation } from '../utils/storage';
import { ProductVisual } from './ProductVisual';
import { StarRating } from './StarRating';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  location: DeliveryLocation;
  onClose: () => void;
  onAddToCart: (product: Product, variantId: string, quantity: number) => void;
  onBuyNow: (product: Product, variantId: string, quantity: number) => void;
  onToggleWishlist: (productId: string) => void;
  onOpenLocation: () => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  location,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  onOpenLocation,
}: ProductDetailModalProps) {
  const {
    lang,
    t,
    num,
    price,
    deptName,
    productName,
    tagLabel,
    specLabel,
    deliveryInfo,
    paymentInfo,
    cityLabel,
  } = useLanguage();
  const [selectedVariantId, setSelectedVariantId] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const unitPriceCents = getUnitPriceCents(product, activeVariant);
  const priceParts = getLocalizedPriceParts(unitPriceCents, lang);
  const discountPct = getDiscountPercent(product);
  const maxQty = Math.max(1, Math.min(10, activeVariant.stock));
  const installmentCents = Math.ceil(unitPriceCents / 4);
  const displayName = productName(product);
  const localizedTag = tagLabel(product.tag);

  const ratingBreakdown = [
    { stars: 5, pct: product.rating >= 4.9 ? 88 : 78 },
    { stars: 4, pct: product.rating >= 4.9 ? 9 : 15 },
    { stars: 3, pct: 4 },
    { stars: 2, pct: 2 },
    { stars: 1, pct: 1 },
  ];

  const renderPrice = (size: 'lg' | 'md') =>
    lang === 'fa' ? (
      <span className="inline-flex items-baseline gap-1 text-[#0e2a24] tabular-nums">
        <span className={size === 'lg' ? 'text-3xl font-extrabold leading-none' : 'text-2xl font-extrabold leading-none'}>
          {priceParts.whole}
        </span>
        {unitPriceCents % 100 !== 0 && (
          <span className="text-xs font-semibold">.{priceParts.fraction}</span>
        )}
        <span className="text-xs font-semibold text-[#52605b]">{priceParts.symbol}</span>
      </span>
    ) : (
      <span className="inline-flex items-start text-[#0e2a24] tabular-nums">
        <span className="mt-1 text-xs font-semibold">{priceParts.symbol}</span>
        <span className={size === 'lg' ? 'text-3xl font-extrabold leading-none' : 'text-2xl font-extrabold leading-none'}>
          {priceParts.whole}
        </span>
        <span className="mt-1 text-xs font-semibold">{priceParts.fraction}</span>
      </span>
    );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-0 backdrop-blur-[1px] sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-product-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in flex h-full w-full max-w-[1220px] flex-col overflow-hidden bg-white text-[#18201e] shadow-2xl sm:max-h-[92vh] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top breadcrumb bar */}
        <div className="flex items-center justify-between border-b border-[#dfe3dd] bg-[#f4f5f2] px-4 py-3 text-xs text-[#52605b] sm:px-6">
          <p className="truncate">
            <span>{deptName(product.category)}</span>
            <span className="mx-1.5">/</span>
            <span className="font-semibold text-[#0f6e5d]">{product.brand}</span>
            <span className="mx-1.5 hidden sm:inline">/</span>
            <span className="hidden sm:inline" dir="ltr">
              SKU {activeVariant.sku}
            </span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeProductDetails}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#52605b] hover:bg-[#e5e9e3] hover:text-[#18201e]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable 3-column body */}
        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Column 1: Image & Variants */}
            <div className="lg:col-span-4">
              <div className="sticky top-0 space-y-3">
                <ProductVisual
                  product={product}
                  accentHex={activeVariant.swatchHex}
                  className="aspect-[4/3] w-full rounded-xl border border-[#dfe3dd] bg-[#f4f5f2]"
                />
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const selected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => {
                          setSelectedVariantId(variant.id);
                          setQuantity(1);
                        }}
                        aria-pressed={selected}
                        className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                          selected
                            ? 'border-[#0f6e5d] bg-[#e6f3f0] ring-1 ring-[#0f6e5d]'
                            : 'border-[#dfe3dd] bg-white hover:border-[#0f6e5d]'
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-black/20"
                          style={{ backgroundColor: variant.swatchHex }}
                        />
                        <span>{variant.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Column 2: Info, Bullets, In The Box */}
            <div className="space-y-4 lg:col-span-5">
              <div className="border-b border-[#eceee9] pb-3.5">
                <p className="text-xs font-semibold text-[#0f6e5d]">
                  {t.visitStorePrefix} {product.brand} {t.visitStoreSuffix}
                </p>
                <h2
                  id="pdp-product-title"
                  className="mt-1 text-xl font-bold leading-snug text-[#0e2a24] sm:text-2xl"
                >
                  {displayName}
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-[#0e2a24] tabular-nums">
                    {num(product.rating.toFixed(1))}
                  </span>
                  <StarRating rating={product.rating} size="md" />
                  <span className="font-medium text-[#0f6e5d] tabular-nums">
                    {num(product.reviewCount)} {t.verifiedRatings}
                  </span>
                  {localizedTag && (
                    <span className="rounded bg-[#0e2a24] px-2 py-0.5 text-[10px] font-bold text-white">
                      {localizedTag}
                    </span>
                  )}
                </div>
              </div>

              <div className="border-b border-[#eceee9] pb-3.5">
                <div className="flex items-baseline gap-2.5">
                  {discountPct > 0 && (
                    <span
                      dir="ltr"
                      className="rounded bg-[#fdf0ec] px-2 py-0.5 text-sm font-bold text-[#c94026] tabular-nums"
                    >
                      -{num(discountPct)}%
                    </span>
                  )}
                  {renderPrice('lg')}
                </div>
                {product.compareAtPriceCents && (
                  <p className="mt-1.5 text-xs text-[#52605b] tabular-nums">
                    {t.listPrice}{' '}
                    <span className="line-through">{price(product.compareAtPriceCents)}</span>
                  </p>
                )}
                <p className="mt-1 text-xs text-[#31403b]">
                  {t.payIn4Prefix}{' '}
                  <strong className="text-[#0e2a24] tabular-nums">
                    {price(installmentCents)}
                  </strong>{' '}
                  {t.payIn4Suffix}
                </p>
                <p className="mt-1 text-xs text-[#52605b]">
                  {t.selectedOption}{' '}
                  <strong className="text-[#18201e]">{activeVariant.name}</strong>
                  {activeVariant.priceDeltaCents > 0
                    ? ` (+${price(activeVariant.priceDeltaCents)})`
                    : ''}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0e2a24]">{t.aboutThisItem}</h3>
                <p
                  dir="ltr"
                  className="mt-1.5 text-left text-xs leading-relaxed text-[#31403b]"
                >
                  {product.description}
                </p>
                <ul
                  dir="ltr"
                  className="mt-2.5 list-disc space-y-1.5 pl-5 text-left text-xs leading-relaxed text-[#18201e]"
                >
                  {product.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#dfe3dd] bg-[#f4f5f2] p-3.5">
                <h3 className="text-xs font-bold text-[#0e2a24]">{t.whatsInTheBox}</h3>
                <ul
                  dir="ltr"
                  className="mt-2 grid grid-cols-1 gap-1.5 text-left text-xs text-[#18201e] sm:grid-cols-2"
                >
                  {product.inTheBox.map((entry) => (
                    <li key={entry} className="flex items-start gap-1.5">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#147a49]" aria-hidden="true" />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Column 3: Modern Kanso Purchase Panel */}
            <aside className="lg:col-span-3">
              <div className="sticky top-0 space-y-3.5 rounded-2xl border border-[#dfe3dd] bg-[#fafbf9] p-4 text-xs">
                {renderPrice('md')}

                <div className="space-y-1.5">
                  <p className="flex items-center gap-1 font-bold text-[#0f6e5d]">
                    <Check className="h-3.5 w-3.5 text-[#147a49]" aria-hidden="true" />
                    {t.expressReturns}
                  </p>
                  <p className="leading-relaxed text-[#31403b]">{t.freeStdDeliveryNote}</p>
                  <button
                    type="button"
                    onClick={onOpenLocation}
                    className="flex items-center gap-1 font-medium text-[#0f6e5d] hover:text-[#c94026] hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {t.deliverTo} {cityLabel(location.city)} {num(location.postalCode)}
                  </button>
                </div>

                <p
                  className={`text-sm font-bold ${
                    activeVariant.stock <= 4 ? 'text-[#c94026]' : 'text-[#147a49]'
                  }`}
                >
                  {activeVariant.stock <= 4
                    ? `${t.onlyLeftOrderSoonPrefix} ${num(activeVariant.stock)} ${t.onlyLeftOrderSoonSuffix}`
                    : t.inStock}
                </p>

                <div className="flex items-center gap-2">
                  <label htmlFor="pdp-qty-select" className="text-xs font-semibold text-[#18201e]">
                    {t.qty}
                  </label>
                  <select
                    id="pdp-qty-select"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="h-8 min-w-[64px] rounded-lg border border-[#c2cbc5] bg-white px-2.5 text-xs font-semibold text-[#18201e] focus:border-[#0f6e5d] focus:outline-none"
                  >
                    {Array.from({ length: maxQty }, (_, idx) => idx + 1).map((n) => (
                      <option key={n} value={n}>
                        {num(n)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onAddToCart(product, activeVariant.id, quantity)}
                    className="min-h-[40px] w-full rounded-xl bg-[#0f6e5d] px-4 text-xs font-bold text-white transition-colors hover:bg-[#0a5447]"
                  >
                    {t.addToCart}
                  </button>
                  <button
                    type="button"
                    onClick={() => onBuyNow(product, activeVariant.id, quantity)}
                    className="min-h-[40px] w-full rounded-xl bg-[#0e2a24] px-4 text-xs font-bold text-white transition-colors hover:bg-[#19443a]"
                  >
                    {t.buyNow}
                  </button>
                </div>

                <dl className="space-y-1.5 border-t border-[#dfe3dd] pt-3 text-[11px] text-[#52605b]">
                  <div className="flex justify-between gap-2">
                    <dt>{t.shipsFrom}</dt>
                    <dd className="font-medium text-[#18201e]">{t.brandName}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>{t.soldBy}</dt>
                    <dd className="font-medium text-[#0f6e5d]">{product.brand}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="shrink-0">{t.returnsPolicy}</dt>
                    <dd dir="ltr" className="text-end text-[#18201e]">
                      {product.returnPolicy}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>{t.paymentLabel}</dt>
                    <dd className="flex items-center gap-1 font-medium text-[#0f6e5d]">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      {t.sevenSecureMethods}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  className="flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#c2cbc5] bg-white px-3 text-xs font-semibold text-[#18201e] transition-colors hover:bg-[#f4f5f2]"
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${
                      isWishlisted ? 'fill-[#c94026] text-[#c94026]' : 'text-[#52605b]'
                    }`}
                    aria-hidden="true"
                  />
                  {isWishlisted ? t.savedToWishlist : t.addToList}
                </button>
              </div>
            </aside>
          </div>

          {/* Technical Specs & Delivery/Payment Summary */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#dfe3dd] pt-6 lg:grid-cols-2">
            <div>
              <h3 className="text-base font-bold text-[#0e2a24]">{t.techSpecs}</h3>
              <dl className="mt-3 divide-y divide-[#eceee9] overflow-hidden rounded-xl border border-[#dfe3dd] text-xs">
                {[
                  { label: 'Brand', value: product.brand },
                  { label: 'Material', value: product.material },
                  { label: 'Dimensions', value: product.dimensions },
                  { label: 'Weight', value: product.weight },
                  { label: 'Origin', value: product.origin },
                  { label: 'Warranty', value: product.warranty },
                  { label: 'Care Instructions', value: product.careInstructions },
                  ...product.specs,
                ]
                  .filter(
                    (spec, idx, arr) =>
                      arr.findIndex((item) => item.label === spec.label) === idx
                  )
                  .map((spec) => (
                    <div key={spec.label} className="grid grid-cols-5">
                      <dt className="col-span-2 bg-[#f4f5f2] px-3.5 py-2.5 font-semibold text-[#52605b]">
                        {specLabel(spec.label)}
                      </dt>
                      <dd
                        dir="ltr"
                        className="col-span-3 bg-white px-3.5 py-2.5 text-left text-[#18201e]"
                      >
                        {spec.value}
                      </dd>
                    </div>
                  ))}
              </dl>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="flex items-center gap-1.5 text-base font-bold text-[#0e2a24]">
                  <Truck className="h-4 w-4 text-[#0f6e5d]" aria-hidden="true" />
                  {t.fiveDeliveryAvailable}
                </h3>
                <ul className="mt-2.5 divide-y divide-[#eceee9] overflow-hidden rounded-xl border border-[#dfe3dd] text-xs">
                  {DELIVERY_METHODS.map((m) => {
                    const info = deliveryInfo(m);
                    return (
                      <li key={m.id} className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                        <div>
                          <p className="font-semibold text-[#18201e]">{info.name}</p>
                          <p className="text-[11px] text-[#52605b]">{info.window}</p>
                        </div>
                        <span className="font-bold text-[#0e2a24] tabular-nums">
                          {m.feeCents === 0 ? t.free : price(m.feeCents)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <h3 className="flex items-center gap-1.5 text-base font-bold text-[#0e2a24]">
                  <CreditCard className="h-4 w-4 text-[#0f6e5d]" aria-hidden="true" />
                  {t.sevenPaymentAvailable}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {PAYMENT_METHODS.map((p) => (
                    <span
                      key={p.id}
                      className="rounded-lg border border-[#dfe3dd] bg-[#f4f5f2] px-2.5 py-1 text-[11px] font-medium text-[#18201e]"
                    >
                      {paymentInfo(p).shortLabel}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-[11px] text-[#52605b]">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4 text-[#147a49]" aria-hidden="true" />
                  {product.warranty}
                </span>
                <span className="flex items-center gap-1">
                  <RotateCcw className="h-4 w-4 text-[#0f6e5d]" aria-hidden="true" />
                  {t.thirtyDayReturns}
                </span>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#dfe3dd] pt-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="text-base font-bold text-[#0e2a24]">{t.customerReviews}</h3>
              <div className="mt-1.5 flex items-center gap-2">
                <StarRating rating={product.rating} size="md" />
                <span className="text-sm font-bold text-[#0e2a24] tabular-nums">
                  {num(product.rating.toFixed(1))} {t.outOfFive}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#52605b] tabular-nums">
                {num(product.reviewCount)} {t.globalVerifiedRatings}
              </p>

              <div className="mt-4 space-y-2 text-xs">
                {ratingBreakdown.map((row) => (
                  <div key={row.stars} className="flex items-center gap-2">
                    <span className="w-12 text-[#0f6e5d] tabular-nums">
                      {num(row.stars)} {t.starSingular}
                    </span>
                    <div className="h-3.5 flex-1 overflow-hidden rounded-md bg-[#eceee9]">
                      <div
                        className="h-full rounded-md bg-[#d97706]"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                    <span className="w-9 text-end text-[#0f6e5d] tabular-nums">
                      {num(row.pct)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-8">
              <h3 className="text-sm font-bold text-[#0e2a24]">{t.topVerifiedReviews}</h3>
              {product.reviews.map((review) => (
                <article
                  key={review.id}
                  className="border-b border-[#eceee9] pb-4 last:border-b-0"
                >
                  <p className="text-xs font-semibold text-[#18201e]">
                    {review.author} <span className="font-normal text-[#52605b]">· {review.location}</span>
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <StarRating rating={review.rating} />
                    <span className="text-xs font-bold text-[#18201e]">{review.headline}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#52605b]">
                    {t.reviewedOn} {num(review.date)}
                    {review.verified && (
                      <span className="ms-2 font-semibold text-[#0f6e5d]">{t.verifiedPurchase}</span>
                    )}
                  </p>
                  <p dir="ltr" className="mt-1.5 text-left text-xs leading-relaxed text-[#31403b]">
                    {review.comment}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
