import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { AllMenuDrawer } from './components/AllMenuDrawer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutView } from './components/CheckoutView';
import { CraftSection } from './components/CraftSection';
import { FilterSidebar } from './components/FilterSidebar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationModal } from './components/LocationModal';
import { OrderConfirmation } from './components/OrderConfirmation';
import { OrderHistoryDrawer } from './components/OrderHistoryDrawer';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductVisual } from './components/ProductVisual';
import { useLanguage } from './context/LanguageContext';
import { PRODUCTS } from './data/products';
import type {
  CartItem,
  CategoryFilter,
  CheckoutFormValues,
  DeliveryMethodId,
  Order,
  Product,
  SortOption,
} from './types/shop';
import {
  addItemToCart,
  buildOrderRecord,
  calculateCartTotals,
  filterMarketplaceProducts,
  getDiscountPercent,
  type PriceBucket,
  removeCartItem,
  updateCartItemQuantity,
} from './utils/shopLogic';
import {
  type DeliveryLocation,
  loadCart,
  loadDeliveryLocation,
  loadGiftCardCode,
  loadOrders,
  loadPromoCode,
  loadWishlist,
  saveCart,
  saveDeliveryLocation,
  saveGiftCardCode,
  saveOrders,
  savePromoCode,
  saveWishlist,
} from './utils/storage';

type ViewMode = 'shop' | 'checkout' | 'confirmation';

export default function App() {
  const { t, lang, num, price, deptName, productName } = useLanguage();
  const [viewMode, setViewMode] = useState<ViewMode>('shop');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [priceBucket, setPriceBucket] = useState<PriceBucket>('all');
  const [minRating, setMinRating] = useState(0);
  const [dealsOnly, setDealsOnly] = useState(false);
  const [expressOnly, setExpressOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);

  const [selectedDeliveryId, setSelectedDeliveryId] = useState<DeliveryMethodId>('standard');
  const [deliveryLocation, setDeliveryLocation] = useState<DeliveryLocation>(() =>
    loadDeliveryLocation()
  );
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [wishlist, setWishlist] = useState<string[]>(() => loadWishlist());
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(() => loadPromoCode());
  const [appliedGiftCardCode, setAppliedGiftCardCode] = useState<string | null>(() =>
    loadGiftCardCode()
  );
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => saveCart(cart), [cart]);
  useEffect(() => saveWishlist(wishlist), [wishlist]);
  useEffect(() => saveOrders(orders), [orders]);
  useEffect(() => savePromoCode(appliedPromoCode), [appliedPromoCode]);
  useEffect(() => saveGiftCardCode(appliedGiftCardCode), [appliedGiftCardCode]);
  useEffect(() => saveDeliveryLocation(deliveryLocation), [deliveryLocation]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const visibleProducts = useMemo(
    () =>
      filterMarketplaceProducts(PRODUCTS, {
        category,
        searchQuery,
        sort: sortOption,
        priceBucket,
        minRating,
        dealsOnly,
        expressOnly,
        savedOnly,
        wishlistIds: wishlist,
      }),
    [category, searchQuery, sortOption, priceBucket, minRating, dealsOnly, expressOnly, savedOnly, wishlist]
  );

  const dealProducts = useMemo(
    () => PRODUCTS.filter((product) => getDiscountPercent(product) > 0),
    []
  );

  const cartTotals = useMemo(
    () =>
      calculateCartTotals(
        cart,
        PRODUCTS,
        appliedPromoCode,
        selectedDeliveryId,
        'card',
        appliedGiftCardCode
      ),
    [cart, appliedPromoCode, selectedDeliveryId, appliedGiftCardCode]
  );

  const hasActiveFilters =
    category !== 'All' ||
    searchQuery.trim().length > 0 ||
    priceBucket !== 'all' ||
    minRating > 0 ||
    dealsOnly ||
    expressOnly ||
    savedOnly;

  function showToast(message: string) {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2400);
  }

  function scrollToElement(id: string) {
    window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  }

  function clearAllFilters() {
    setCategory('All');
    setSearchQuery('');
    setPriceBucket('all');
    setMinRating(0);
    setDealsOnly(false);
    setExpressOnly(false);
    setSavedOnly(false);
  }

  function handleNavigateCategory(nextCategory: CategoryFilter) {
    setCategory(nextCategory);
    setDealsOnly(false);
    setSavedOnly(false);
    setViewMode('shop');
    scrollToElement('collection-section');
  }

  function handleToggleDeals() {
    setDealsOnly((prev) => !prev || viewMode !== 'shop');
    setSavedOnly(false);
    setCategory('All');
    setViewMode('shop');
    scrollToElement('collection-section');
  }

  function handleOpenSaved() {
    setSavedOnly(true);
    setDealsOnly(false);
    setCategory('All');
    setViewMode('shop');
    scrollToElement('collection-section');
  }

  function handleSearchSubmit() {
    setViewMode('shop');
    scrollToElement('collection-section');
  }

  function handleGoHome() {
    clearAllFilters();
    setViewMode('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleScrollToServices() {
    if (viewMode !== 'shop') {
      setViewMode('shop');
      window.setTimeout(() => scrollToElement('craft-section'), 120);
      return;
    }
    scrollToElement('craft-section');
  }

  function handleAddToCart(product: Product, variantId: string, quantity = 1, openCart = true) {
    setCart((prev) => addItemToCart(prev, product, variantId, quantity));
    setSelectedProduct(null);
    if (openCart) {
      setIsCartOpen(true);
    }
    const display = productName(product);
    showToast(
      lang === 'fa'
        ? `${display} ${t.toastAddedSuffix}`
        : `${t.toastAddedPrefix} ${display} ${t.toastAddedSuffix}`
    );
  }

  function handleBuyNow(product: Product, variantId: string, quantity = 1) {
    setCart((prev) => addItemToCart(prev, product, variantId, quantity));
    setSelectedProduct(null);
    setIsCartOpen(false);
    setViewMode('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleQuickAdd(product: Product) {
    const defaultVariant = product.variants[0];
    if (!defaultVariant) return;
    handleAddToCart(product, defaultVariant.id, 1, true);
  }

  function handleBuyAgain(productId: string, variantId: string) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    setIsOrdersOpen(false);
    handleAddToCart(product, variantId, 1, true);
  }

  function handleUpdateQuantity(productId: string, variantId: string, nextQuantity: number) {
    setCart((prev) => updateCartItemQuantity(prev, PRODUCTS, productId, variantId, nextQuantity));
  }

  function handleRemoveItem(productId: string, variantId: string) {
    setCart((prev) => removeCartItem(prev, productId, variantId));
  }

  function handleToggleWishlist(productId: string) {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? t.toastRemovedWish : t.toastSavedWish);
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  }

  function handleProceedToCheckout() {
    setIsCartOpen(false);
    setViewMode('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSubmitOrder(values: CheckoutFormValues) {
    const newOrder = buildOrderRecord(
      cart,
      PRODUCTS,
      values,
      appliedPromoCode,
      appliedGiftCardCode,
      orders.length
    );
    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    setCart([]);
    setAppliedPromoCode(null);
    setAppliedGiftCardCode(null);
    setViewMode('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f5f2] text-[#18201e]">
      <Header
        cartCount={cartTotals.itemCount}
        orderCount={orders.length}
        savedCount={wishlist.length}
        location={deliveryLocation}
        searchQuery={searchQuery}
        searchCategory={category}
        activeCategory={category}
        dealsOnly={dealsOnly}
        onSearchQueryChange={setSearchQuery}
        onSearchCategoryChange={setCategory}
        onSearchSubmit={handleSearchSubmit}
        onOpenMenu={() => setIsMenuOpen(true)}
        onOpenLocation={() => setIsLocationOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onOpenSaved={handleOpenSaved}
        onNavigateCategory={handleNavigateCategory}
        onToggleDeals={handleToggleDeals}
        onScrollToServices={handleScrollToServices}
        onGoHome={handleGoHome}
      />

      {viewMode === 'shop' && (
        <main className="flex-1">
          <Hero
            products={PRODUCTS}
            onSelectCategory={handleNavigateCategory}
            onSelectProduct={setSelectedProduct}
            onToggleDeals={handleToggleDeals}
            onScrollToServices={handleScrollToServices}
          />

          {/* Horizontal Today's Deals Strip */}
          {dealProducts.length > 0 && (
            <section className="mx-auto max-w-[1500px] px-3 pb-4 sm:px-5">
              <div className="rounded-2xl border border-[#dfe3dd] bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h2 className="text-lg font-bold text-[#0e2a24]">{t.todaysDeals}</h2>
                    <button
                      type="button"
                      onClick={handleToggleDeals}
                      className="text-xs font-semibold text-[#0f6e5d] hover:text-[#c94026] hover:underline"
                    >
                      {t.seeAllDeals}
                    </button>
                  </div>
                </div>

                <div className="no-scrollbar mt-3.5 flex gap-3.5 overflow-x-auto pb-1">
                  {dealProducts.map((product) => {
                    const pct = getDiscountPercent(product);
                    return (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="group w-[200px] shrink-0 text-start sm:w-[220px]"
                      >
                        <ProductVisual
                          product={product}
                          className="aspect-[4/3] w-full rounded-xl bg-[#f4f5f2] transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                        <div className="mt-2 flex items-center gap-1.5">
                          <span className="rounded bg-[#c94026] px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                            {num(pct)}% {t.offSuffix}
                          </span>
                          <span className="text-[11px] font-bold text-[#c94026]">{t.dealBadge}</span>
                        </div>
                        <p className="mt-1 line-clamp-1 text-xs font-semibold text-[#18201e] group-hover:text-[#0f6e5d]">
                          {productName(product)}
                        </p>
                        <p className="text-xs font-bold text-[#0e2a24] tabular-nums">
                          {price(product.basePriceCents)}{' '}
                          {product.compareAtPriceCents && (
                            <span className="font-normal text-[#66736e] line-through">
                              {price(product.compareAtPriceCents)}
                            </span>
                          )}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* Main Catalog Results Grid with Facet Sidebar */}
          <section
            id="collection-section"
            className="scroll-mt-28 mx-auto max-w-[1500px] px-3 pb-6 sm:px-5"
          >
            {/* Results Top Bar */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#dfe3dd] bg-white px-4 py-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#31403b]">
                <span className="tabular-nums">
                  {num(visibleProducts.length === 0 ? 0 : 1)}–{num(visibleProducts.length)} /{' '}
                  {num(PRODUCTS.length)} {t.resultsCount}
                </span>
                {category !== 'All' && (
                  <span>
                    {t.inCategory}{' '}
                    <strong className="text-[#0f6e5d]">{deptName(category)}</strong>
                  </span>
                )}
                {dealsOnly && (
                  <span className="rounded bg-[#c94026] px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {t.dealsLabel}
                  </span>
                )}
                {savedOnly && (
                  <span className="rounded bg-[#0f6e5d] px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {t.wishlist}
                  </span>
                )}
                {searchQuery.trim() && (
                  <span>
                    {t.searchFor}{' '}
                    <strong className="text-[#0e2a24]">&ldquo;{searchQuery.trim()}&rdquo;</strong>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#c2cbc5] bg-[#f4f5f2] px-3 text-xs font-semibold text-[#18201e] lg:hidden"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.filters}
                </button>

                <div className="relative">
                  <label htmlFor="catalog-sort" className="sr-only">
                    {t.sortBy}
                  </label>
                  <select
                    id="catalog-sort"
                    value={sortOption}
                    onChange={(event) => setSortOption(event.target.value as SortOption)}
                    className="h-9 appearance-none rounded-lg border border-[#c2cbc5] bg-[#f4f5f2] ps-3 pe-8 text-xs font-semibold text-[#18201e] hover:bg-[#e8ebe6] focus:border-[#0f6e5d] focus:outline-none"
                  >
                    <option value="featured">{t.sortFeatured}</option>
                    <option value="price-asc">{t.sortPriceAsc}</option>
                    <option value="price-desc">{t.sortPriceDesc}</option>
                    <option value="rating-desc">{t.sortRatingDesc}</option>
                    <option value="name-asc">{t.sortNameAsc}</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute end-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52605b]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Desktop Sidebar */}
              <div className="hidden lg:col-span-2 lg:block">
                <FilterSidebar
                  products={PRODUCTS}
                  category={category}
                  priceBucket={priceBucket}
                  minRating={minRating}
                  dealsOnly={dealsOnly}
                  expressOnly={expressOnly}
                  savedOnly={savedOnly}
                  savedCount={wishlist.length}
                  hasActiveFilters={hasActiveFilters}
                  onSelectCategory={(next) => {
                    setCategory(next);
                    setSavedOnly(false);
                  }}
                  onSelectPriceBucket={setPriceBucket}
                  onSelectMinRating={setMinRating}
                  onToggleDeals={() => setDealsOnly((v) => !v)}
                  onToggleExpress={() => setExpressOnly((v) => !v)}
                  onToggleSaved={() => setSavedOnly((v) => !v)}
                  onClearAll={clearAllFilters}
                />
              </div>

              {/* Product Grid */}
              <div className="lg:col-span-10">
                {visibleProducts.length === 0 ? (
                  <div className="rounded-2xl border border-[#dfe3dd] bg-white p-12 text-center">
                    <p className="text-base font-bold text-[#0e2a24]">{t.noProductsTitle}</p>
                    <p className="mt-1 text-xs text-[#52605b]">{t.noProductsDesc}</p>
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="mt-4 min-h-[38px] rounded-xl bg-[#0f6e5d] px-5 text-xs font-bold text-white hover:bg-[#0a5447]"
                    >
                      {t.clearAllFilters}
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                    {visibleProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onSelect={setSelectedProduct}
                        onQuickAdd={handleQuickAdd}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          <CraftSection />
        </main>
      )}

      {viewMode === 'checkout' && (
        <CheckoutView
          cart={cart}
          products={PRODUCTS}
          appliedPromoCode={appliedPromoCode}
          appliedGiftCardCode={appliedGiftCardCode}
          initialDeliveryId={selectedDeliveryId}
          location={deliveryLocation}
          onChangeDelivery={setSelectedDeliveryId}
          onBackToShop={() => setViewMode('shop')}
          onSubmitOrder={handleSubmitOrder}
        />
      )}

      {viewMode === 'confirmation' && lastOrder && (
        <OrderConfirmation
          order={lastOrder}
          onContinueShopping={handleGoHome}
          onViewOrders={() => setIsOrdersOpen(true)}
        />
      )}

      <Footer
        orderCount={orders.length}
        onSelectCategory={handleNavigateCategory}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onToggleDeals={handleToggleDeals}
        onScrollToServices={handleScrollToServices}
      />

      {/* Mobile Filter Drawer */}
      {isMobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-start bg-black/55 backdrop-blur-[1px] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t.filters}
          onClick={() => setIsMobileFilterOpen(false)}
        >
          <div
            className="animate-drawer-left flex h-full w-full max-w-[300px] flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#0e2a24] px-4 py-3.5 text-white">
              <span className="text-sm font-bold">{t.filters}</span>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                aria-label={t.closeMenu}
                className="p-1"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <FilterSidebar
                products={PRODUCTS}
                category={category}
                priceBucket={priceBucket}
                minRating={minRating}
                dealsOnly={dealsOnly}
                expressOnly={expressOnly}
                savedOnly={savedOnly}
                savedCount={wishlist.length}
                hasActiveFilters={hasActiveFilters}
                onSelectCategory={(next) => {
                  setCategory(next);
                  setSavedOnly(false);
                }}
                onSelectPriceBucket={setPriceBucket}
                onSelectMinRating={setMinRating}
                onToggleDeals={() => setDealsOnly((v) => !v)}
                onToggleExpress={() => setExpressOnly((v) => !v)}
                onToggleSaved={() => setSavedOnly((v) => !v)}
                onClearAll={clearAllFilters}
              />
            </div>
            <div className="border-t border-[#dfe3dd] p-3">
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="min-h-[40px] w-full rounded-xl bg-[#0f6e5d] text-xs font-bold text-white"
              >
                {t.showResults} ({num(visibleProducts.length)})
              </button>
            </div>
          </div>
        </div>
      )}

      <AllMenuDrawer
        isOpen={isMenuOpen}
        location={deliveryLocation}
        savedCount={wishlist.length}
        orderCount={orders.length}
        onClose={() => setIsMenuOpen(false)}
        onSelectCategory={handleNavigateCategory}
        onSelectDeals={handleToggleDeals}
        onOpenSaved={handleOpenSaved}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onOpenLocation={() => setIsLocationOpen(true)}
        onScrollToServices={handleScrollToServices}
      />

      <LocationModal
        isOpen={isLocationOpen}
        location={deliveryLocation}
        onSave={setDeliveryLocation}
        onClose={() => setIsLocationOpen(false)}
      />

      <ProductDetailModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        location={deliveryLocation}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(product, variantId, qty) => handleAddToCart(product, variantId, qty, true)}
        onBuyNow={handleBuyNow}
        onToggleWishlist={handleToggleWishlist}
        onOpenLocation={() => setIsLocationOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        products={PRODUCTS}
        totals={cartTotals}
        appliedPromoCode={appliedPromoCode}
        appliedGiftCardCode={appliedGiftCardCode}
        selectedDeliveryId={selectedDeliveryId}
        onChangeDelivery={setSelectedDeliveryId}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onApplyPromo={setAppliedPromoCode}
        onApplyGiftCard={setAppliedGiftCardCode}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <OrderHistoryDrawer
        isOpen={isOrdersOpen}
        orders={orders}
        onClose={() => setIsOrdersOpen(false)}
        onBuyAgain={handleBuyAgain}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 start-1/2 z-50 -translate-x-1/2 rounded-xl bg-[#0e2a24] px-4 py-2.5 text-xs font-semibold text-white shadow-lg rtl:translate-x-1/2"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
