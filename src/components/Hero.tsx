import { useState } from 'react';
import { ChevronLeft, ChevronRight, CreditCard, ShieldCheck, Truck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MAX_HERO_IMAGE_URL } from '../data/commerce';
import type { CategoryFilter, Product, ProductCategory } from '../types/shop';
import { ProductVisual } from './ProductVisual';

interface HeroProps {
  products: Product[];
  onSelectCategory: (category: CategoryFilter) => void;
  onSelectProduct: (product: Product) => void;
  onToggleDeals: () => void;
  onScrollToServices: () => void;
}

const SLIDE_MEDIA = [
  {
    bgClass: 'from-[#0e2a24] via-[#153c33] to-[#1e5246]',
    imageUrl: MAX_HERO_IMAGE_URL,
  },
  {
    bgClass: 'from-[#162936] via-[#1e3d4f] to-[#0f6e5d]',
    imageUrl:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=80',
  },
  {
    bgClass: 'from-[#2b2320] via-[#462f26] to-[#0e2a24]',
    imageUrl:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80',
  },
];

export function Hero({
  products,
  onSelectCategory,
  onSelectProduct,
  onToggleDeals,
  onScrollToServices,
}: HeroProps) {
  const { t, isRtl, num, price, deptShort, productName } = useLanguage();
  const [slideIndex, setSlideIndex] = useState(0);
  const slide = t.slides[slideIndex];
  const media = SLIDE_MEDIA[slideIndex];

  const byId = (id: string) => products.find((p) => p.id === id);
  const lifestyleQuad: { category: ProductCategory; fallback: string; product?: Product }[] = [
    { category: 'Fashion & Apparel', fallback: 'Fashion', product: byId('empress-velvet-blazer') },
    { category: 'Electronics & Audio', fallback: 'Audio & Tech', product: byId('marlowe-turntable') },
    { category: 'Beauty & Fragrance', fallback: 'Fragrance', product: byId('saffron-oud-extrait') },
    { category: 'Jewelry & Watches', fallback: 'Watches', product: byId('aurelia-chronograph') },
  ];

  const homeQuad: { category: ProductCategory; fallback: string; product?: Product }[] = [
    { category: 'Home & Decor', fallback: 'Lighting', product: byId('oslo-arc-lamp') },
    { category: 'Home & Decor', fallback: 'Dinnerware', product: byId('koto-pitcher') },
    { category: 'Gourmet Pantry', fallback: 'Gourmet', product: byId('imperial-pantry-chest') },
    { category: 'Books & Print', fallback: 'Books', product: byId('grand-tour-monograph') },
  ];

  const dealProduct = byId('marlowe-turntable') ?? products[0];

  function handleSlideCta() {
    if (slide.action === 'deals') onToggleDeals();
    else if (slide.action === 'audio') onSelectCategory('Electronics & Audio');
    else onScrollToServices();
  }

  function handlePrev() {
    setSlideIndex((i) => (i - 1 + t.slides.length) % t.slides.length);
  }

  function handleNext() {
    setSlideIndex((i) => (i + 1) % t.slides.length);
  }

  return (
    <section className="mx-auto max-w-[1500px] px-3 pb-4 pt-4 sm:px-5">
      {/* Contained Rounded Editorial Split Banner (completely distinct from Amazon full-bleed fade) */}
      <div
        className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${media.bgClass} text-white shadow-sm`}
      >
        <div className="grid grid-cols-1 items-center gap-6 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-12 lg:gap-8 lg:px-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#8ad8c7] uppercase">
              {slide.eyebrow}
            </p>
            <h1 className="mt-2.5 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
              {slide.title}
            </h1>
            <p className="mt-3 max-w-[54ch] text-xs leading-relaxed text-[#d7e5e0] sm:text-sm">
              {slide.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSlideCta}
                className="min-h-[42px] rounded-xl bg-[#0f6e5d] px-6 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#148671] sm:text-sm"
              >
                {slide.cta}
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('All')}
                className="min-h-[42px] rounded-xl border border-white/30 bg-white/10 px-5 text-xs font-semibold text-white transition-colors hover:bg-white/20 sm:text-sm"
              >
                {t.browseAllItems} {num(products.length)}
              </button>
            </div>

            {/* Slide Controls & Indicators */}
            <div className="mt-7 flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.prevBanner}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                {isRtl ? (
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <div className="flex items-center gap-1.5">
                {t.slides.map((item, idx) => (
                  <button
                    key={item.eyebrow}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`${num(idx + 1)} / ${num(t.slides.length)}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === slideIndex ? 'w-7 bg-[#8ad8c7]' : 'w-2 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t.nextBanner}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                {isRtl ? (
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Framed Visual Feature Card */}
          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-black/20 shadow-xl">
              <img
                src={media.imageUrl}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              {dealProduct && (
                <button
                  type="button"
                  onClick={() => onSelectProduct(dealProduct)}
                  className="absolute bottom-3 inset-x-3 flex items-center gap-3 rounded-xl bg-white/95 p-2.5 text-start text-[#18201e] shadow-lg backdrop-blur transition-transform hover:scale-[1.01]"
                >
                  <ProductVisual
                    product={dealProduct}
                    className="h-14 w-16 shrink-0 rounded-lg bg-[#f4f5f2]"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded bg-[#c94026] px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {t.featuredDeal}
                    </span>
                    <p className="mt-0.5 truncate text-xs font-bold text-[#18201e]">
                      {productName(dealProduct)}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-extrabold text-[#0e2a24] tabular-nums">
                    {price(dealProduct.basePriceCents)}
                  </p>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Spaced 4-Column Discovery Strip */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Card 1 */}
        <div className="flex flex-col rounded-xl border border-[#dfe3dd] bg-white p-4">
          <h2 className="text-sm font-bold text-[#0e2a24]">{t.shopByTopDept}</h2>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {lifestyleQuad.map((tile) =>
              tile.product ? (
                <button
                  key={tile.fallback}
                  type="button"
                  onClick={() => onSelectCategory(tile.category)}
                  className="group text-start"
                >
                  <ProductVisual
                    product={tile.product}
                    className="aspect-[4/3] w-full rounded-lg bg-[#f4f5f2]"
                  />
                  <span className="mt-1.5 block truncate text-[11px] font-medium text-[#31403b] group-hover:text-[#0f6e5d]">
                    {deptShort(tile.category, tile.fallback)}
                  </span>
                </button>
              ) : null
            )}
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="mt-auto pt-3 text-start text-xs font-semibold text-[#0f6e5d] hover:text-[#c94026] hover:underline"
          >
            {t.seeAllDepts}
          </button>
        </div>

        {/* Card 2 */}
        <div className="flex flex-col rounded-xl border border-[#dfe3dd] bg-white p-4">
          <h2 className="text-sm font-bold text-[#0e2a24]">{t.refreshHomePantry}</h2>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {homeQuad.map((tile) =>
              tile.product ? (
                <button
                  key={tile.fallback}
                  type="button"
                  onClick={() => onSelectCategory(tile.category)}
                  className="group text-start"
                >
                  <ProductVisual
                    product={tile.product}
                    className="aspect-[4/3] w-full rounded-lg bg-[#f4f5f2]"
                  />
                  <span className="mt-1.5 block truncate text-[11px] font-medium text-[#31403b] group-hover:text-[#0f6e5d]">
                    {deptShort(tile.category, tile.fallback)}
                  </span>
                </button>
              ) : null
            )}
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory('Home & Decor')}
            className="mt-auto pt-3 text-start text-xs font-semibold text-[#0f6e5d] hover:text-[#c94026] hover:underline"
          >
            {t.exploreHomeDecor}
          </button>
        </div>

        {/* Card 3: Deal Spotlight */}
        {dealProduct && (
          <div className="flex flex-col rounded-xl border border-[#dfe3dd] bg-white p-4">
            <h2 className="text-sm font-bold text-[#0e2a24]">{t.dealsOnFlagship}</h2>
            <button
              type="button"
              onClick={() => onSelectProduct(dealProduct)}
              className="group mt-3 flex flex-1 flex-col text-start"
            >
              <ProductVisual
                product={dealProduct}
                className="aspect-[4/3] w-full rounded-lg bg-[#f4f5f2]"
              />
              <div className="mt-2.5 flex items-center gap-2">
                <span className="rounded bg-[#c94026] px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                  {t.savePct} {num(11)}%
                </span>
                <span className="text-[11px] font-bold text-[#c94026]">{t.limitedTimeDeal}</span>
              </div>
              <p className="mt-1 line-clamp-1 text-xs font-medium text-[#18201e] group-hover:text-[#0f6e5d]">
                {productName(dealProduct)}
              </p>
            </button>
            <button
              type="button"
              onClick={onToggleDeals}
              className="mt-auto pt-3 text-start text-xs font-semibold text-[#0f6e5d] hover:text-[#c94026] hover:underline"
            >
              {t.shopAllDeals}
            </button>
          </div>
        )}

        {/* Card 4: Delivery & Payment Hub */}
        <div className="flex flex-col rounded-xl border border-[#dfe3dd] bg-white p-4">
          <h2 className="text-sm font-bold text-[#0e2a24]">{t.fastDeliveryTitle}</h2>
          <ul className="mt-3 space-y-3 text-xs text-[#31403b]">
            <li className="flex items-start gap-2.5">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#0f6e5d]" aria-hidden="true" />
              <span>
                <strong className="text-[#0e2a24]">{t.fiveDeliveryTitle}</strong>{' '}
                {t.fiveDeliveryBody}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-[#0f6e5d]" aria-hidden="true" />
              <span>
                <strong className="text-[#0e2a24]">{t.sevenPayTitle}</strong> {t.sevenPayBody}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#147a49]" aria-hidden="true" />
              <span>
                <strong className="text-[#0e2a24]">{t.promoCodesTitle}</strong> {t.promoCodesBody}
              </span>
            </li>
          </ul>
          <button
            type="button"
            onClick={onScrollToServices}
            className="mt-auto pt-3 text-start text-xs font-semibold text-[#0f6e5d] hover:text-[#c94026] hover:underline"
          >
            {t.compareOptions}
          </button>
        </div>
      </div>
    </section>
  );
}
