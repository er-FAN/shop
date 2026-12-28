import { Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Product } from '../types/shop';
import { getLocalizedPriceParts } from '../utils/i18n';
import { getDiscountPercent } from '../utils/shopLogic';
import { ProductVisual } from './ProductVisual';
import { StarRating } from './StarRating';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCard({ product, onSelect, onQuickAdd }: ProductCardProps) {
  const { lang, t, num, price, deptShort, productName, tagLabel } = useLanguage();
  const discountPct = getDiscountPercent(product);
  const priceParts = getLocalizedPriceParts(product.basePriceCents, lang);
  const defaultVariant = product.variants[0];
  const isExpressFree = product.basePriceCents >= 15000;
  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const localizedTag = tagLabel(product.tag);
  const displayName = productName(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#dfe3dd] bg-white transition-all hover:border-[#b9c6be] hover:shadow-md">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative block w-full overflow-hidden bg-[#f4f5f2] text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6e5d]"
        aria-label={`${t.viewDetailsFor} ${displayName}`}
      >
        <ProductVisual
          product={product}
          accentHex={defaultVariant?.swatchHex}
          className="aspect-[4/3] w-full transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {localizedTag && (
          <span className="absolute start-2.5 top-2.5 rounded-md bg-[#0e2a24]/90 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
            {localizedTag}
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-3.5">
        <p className="text-[11px] font-medium text-[#52605b]">
          {product.brand} · {deptShort(product.category, product.category)}
        </p>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-1 line-clamp-2 text-start text-sm font-semibold leading-snug text-[#18201e] transition-colors hover:text-[#0f6e5d]"
        >
          {displayName}
        </button>

        {/* Stars + review count */}
        <div className="mt-1.5 flex items-center gap-1.5">
          <StarRating rating={product.rating} />
          <span className="text-xs font-medium text-[#0f6e5d] tabular-nums">
            {num(product.reviewCount)}
          </span>
        </div>

        {/* Swatch dots */}
        <div className="mt-2 flex items-center gap-1.5">
          {product.variants.slice(0, 4).map((variant) => (
            <span
              key={variant.id}
              title={variant.name}
              className="h-3.5 w-3.5 rounded-full border border-[#c2cbc5]"
              style={{ backgroundColor: variant.swatchHex }}
            />
          ))}
          {product.variants.length > 1 && (
            <span className="text-[11px] text-[#52605b] tabular-nums">
              {num(product.variants.length)} {t.options}
            </span>
          )}
        </div>

        {/* Price block */}
        <div className="mt-2.5">
          {discountPct > 0 && (
            <div className="mb-1 flex items-center gap-1.5">
              <span
                dir="ltr"
                className="rounded bg-[#c94026] px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums"
              >
                -{num(discountPct)}%
              </span>
              <span className="text-[11px] font-semibold text-[#c94026]">{t.limitedTimeDeal}</span>
            </div>
          )}

          <div className="flex flex-wrap items-baseline gap-2">
            {lang === 'fa' ? (
              <span className="inline-flex items-baseline gap-1 text-[#0e2a24] tabular-nums">
                <span className="text-xl font-extrabold leading-none">{priceParts.whole}</span>
                {product.basePriceCents % 100 !== 0 && (
                  <span className="text-xs font-semibold">.{priceParts.fraction}</span>
                )}
                <span className="text-xs font-semibold text-[#52605b]">{priceParts.symbol}</span>
              </span>
            ) : (
              <span className="inline-flex items-start text-[#0e2a24] tabular-nums">
                <span className="mt-0.5 text-xs font-semibold">{priceParts.symbol}</span>
                <span className="text-xl font-extrabold leading-none">{priceParts.whole}</span>
                <span className="mt-0.5 text-[11px] font-semibold">{priceParts.fraction}</span>
              </span>
            )}
            {product.compareAtPriceCents && (
              <span className="text-xs text-[#66736e] line-through tabular-nums">
                {t.listPrice} {price(product.compareAtPriceCents)}
              </span>
            )}
          </div>
        </div>

        {/* Express+ delivery & stock */}
        <div className="mt-2 space-y-0.5 text-xs">
          {isExpressFree ? (
            <p className="flex items-center gap-1 font-medium text-[#18201e]">
              <span className="inline-flex items-center gap-0.5 font-bold text-[#0f6e5d]">
                <Check className="h-3.5 w-3.5 text-[#147a49]" aria-hidden="true" />
                {t.expressPlus}
              </span>
              <span className="text-[#52605b]">{t.freeDelivery}</span>
            </p>
          ) : (
            <p className="text-[#52605b]">
              {t.freePickupPrefix} {product.leadTime}
            </p>
          )}
          <p className={`text-[11px] font-medium ${totalStock <= 8 ? 'text-[#c94026]' : 'text-[#147a49]'}`}>
            {totalStock <= 8
              ? `${t.onlyLeftPrefix} ${num(totalStock)} ${t.onlyLeftSuffix}`
              : t.inStock}
          </p>
        </div>

        {/* Clean Emerald Rounded Action Button (no Amazon yellow pills) */}
        <div className="mt-auto pt-3.5">
          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            aria-label={`${t.addToCart}: ${displayName}`}
            className="min-h-[38px] w-full rounded-lg bg-[#0f6e5d] px-3 text-xs font-bold text-white transition-colors hover:bg-[#0a5447]"
          >
            {t.addToCart}
          </button>
        </div>
      </div>
    </article>
  );
}
