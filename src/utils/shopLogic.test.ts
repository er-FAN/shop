import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import {
  addItemToCart,
  buildOrderRecord,
  calculateCartTotals,
  filterAndSortProducts,
  filterMarketplaceProducts,
  formatCurrency,
  getDiscountPercent,
  getPriceParts,
  resolveGiftCardCode,
  resolvePromoCode,
  updateCartItemQuantity,
  validateCheckoutForm,
} from './shopLogic';

test('formatCurrency formats whole dollars and cents cleanly', () => {
  assert.equal(formatCurrency(46000), '$460');
  assert.equal(formatCurrency(1450), '$14.50');
  assert.equal(formatCurrency(0), '$0');
});

test('filterAndSortProducts supports all departments, brand search, and rating sort', () => {
  const watches = filterAndSortProducts(PRODUCTS, 'Jewelry & Watches', '', 'featured');
  assert.equal(watches.length, 4);
  assert.ok(watches.some((p) => p.id === 'aurelia-chronograph'));

  const searched = filterAndSortProducts(PRODUCTS, 'All', 'Ortofon', 'featured');
  assert.equal(searched.length, 1);
  assert.equal(searched[0].id, 'marlowe-turntable');

  const byRating = filterAndSortProducts(PRODUCTS, 'All', '', 'rating-desc');
  assert.ok(byRating[0].rating >= byRating[byRating.length - 1].rating);
});

test('cart operations merge duplicates and clamp to variant stock', () => {
  const jacket = PRODUCTS[0];
  let cart = addItemToCart([], jacket, 'velvet-plum', 2);
  assert.equal(cart[0].quantity, 2);

  cart = addItemToCart(cart, jacket, 'velvet-plum', 5);
  assert.equal(cart[0].quantity, 3); // plum stock is 3

  cart = updateCartItemQuantity(cart, PRODUCTS, jacket.id, 'velvet-plum', 0);
  assert.equal(cart.length, 0);
});

test('calculateCartTotals handles delivery methods, COD fee, promo, gift card, and BNPL math', () => {
  const chest = PRODUCTS.find((p) => p.id === 'imperial-pantry-chest')!; // $98
  const cart = [{ productId: chest.id, variantId: 'pantry-coffee', quantity: 1 }];

  // Express air delivery ($24) + COD ($4)
  const totalsExpressCod = calculateCartTotals(cart, PRODUCTS, null, 'express', 'cod', null);
  assert.equal(totalsExpressCod.subtotalCents, 9800);
  assert.equal(totalsExpressCod.shippingCents, 2400);
  assert.equal(totalsExpressCod.paymentFeeCents, 400);
  assert.equal(totalsExpressCod.totalCents, 12600);

  // Store pickup (free) + GIFT50 ($50 credit) + Pay in 4
  const totalsPickupGift = calculateCartTotals(cart, PRODUCTS, 'WELCOME10', 'pickup', 'bnpl', 'GIFT50');
  assert.equal(totalsPickupGift.discountCents, 980);
  assert.equal(totalsPickupGift.shippingCents, 0);
  assert.equal(totalsPickupGift.giftCardCreditCents, 5000);
  assert.equal(totalsPickupGift.totalCents, 3820);
  assert.equal(totalsPickupGift.bnplInstallmentCents, 955);
});

test('resolvePromoCode and resolveGiftCardCode validate thresholds and codes', () => {
  assert.equal(resolvePromoCode('GRAND20', 20000).promo, null);
  assert.equal(resolvePromoCode('grand20', 32000).promo?.percentOff, 20);
  assert.equal(resolveGiftCardCode('BAD').giftCard, null);
  assert.equal(resolveGiftCardCode('gift50').giftCard?.valueCents, 5000);
});

test('validateCheckoutForm enforces per-delivery and per-payment fields', () => {
  const pickupBad = validateCheckoutForm({
    fullName: 'Sara Ali',
    email: 'sara@example.com',
    phone: '555-0144',
    address: '',
    city: '',
    postalCode: '',
    deliveryMethodId: 'pickup',
    pickupLocation: '',
    paymentMethod: 'paypal',
    paypalEmail: 'invalid',
  });
  assert.ok(pickupBad.pickupLocation);
  assert.ok(pickupBad.paypalEmail);
  assert.equal(pickupBad.address, undefined); // pickup doesn't require street address

  const whiteGloveGood = validateCheckoutForm({
    fullName: 'Sara Ali',
    email: 'sara@example.com',
    phone: '555-0144',
    address: '88 Orchard Road',
    city: 'London',
    postalCode: 'SW3 4PQ',
    deliveryMethodId: 'white-glove',
    preferredDeliveryDate: '2027-01-05',
    preferredTimeSlot: '09:00 – 12:00 (Morning)',
    paymentMethod: 'bnpl',
  });
  assert.deepEqual(whiteGloveGood, {});
});

test('buildOrderRecord includes delivery method, payment method, and gift card credit', () => {
  const book = PRODUCTS.find((p) => p.id === 'grand-tour-monograph')!;
  const order = buildOrderRecord(
    [{ productId: book.id, variantId: 'book-plum', quantity: 1 }],
    PRODUCTS,
    {
      fullName: 'Sara Ali',
      email: 'sara@example.com',
      phone: '555-0144',
      address: '',
      city: '',
      postalCode: '',
      deliveryMethodId: 'pickup',
      pickupLocation: 'Grand Bazaar Flagship — 118 Mercer Arcade',
      paymentMethod: 'gift-card',
      giftCardCode: 'GIFT50',
    },
    null,
    null,
    0,
    new Date('2026-12-28T12:00:00Z')
  );

  assert.equal(order.orderNumber, '2081');
  assert.equal(order.deliveryMethodName, 'Boutique & Locker Pickup');
  assert.equal(order.paymentMethodName, 'Gift Card / Store Voucher');
  assert.equal(order.giftCardCreditCents, 5000);
  assert.equal(order.totalCents, 6500);
});

test('getPriceParts, getDiscountPercent, and filterMarketplaceProducts handle facets accurately', () => {
  assert.deepEqual(getPriceParts(129000), { whole: '1,290', fraction: '00' });
  assert.deepEqual(getPriceParts(1450), { whole: '14', fraction: '50' });

  const blazer = PRODUCTS.find((p) => p.id === 'empress-velvet-blazer')!;
  assert.equal(getDiscountPercent(blazer), 15);

  const dealsOnly = filterMarketplaceProducts(PRODUCTS, {
    category: 'All',
    searchQuery: '',
    sort: 'featured',
    priceBucket: 'all',
    minRating: 0,
    dealsOnly: true,
    expressOnly: false,
    savedOnly: false,
    wishlistIds: [],
  });
  assert.ok(dealsOnly.length >= 2);
  assert.ok(dealsOnly.every((p) => getDiscountPercent(p) > 0));

  const under100 = filterMarketplaceProducts(PRODUCTS, {
    category: 'All',
    searchQuery: '',
    sort: 'price-asc',
    priceBucket: 'under-100',
    minRating: 4.8,
    dealsOnly: false,
    expressOnly: false,
    savedOnly: false,
    wishlistIds: [],
  });
  assert.ok(under100.length >= 1);
  assert.ok(under100.every((p) => p.basePriceCents < 10000 && p.rating >= 4.8));
});

test('all 36 catalog products use HTTPS internet photos, unique IDs, and verified sample data', () => {
  assert.equal(PRODUCTS.length, 36);
  const ids = new Set(PRODUCTS.map((p) => p.id));
  assert.equal(ids.size, PRODUCTS.length);
  for (const product of PRODUCTS) {
    assert.ok(product.imageUrl?.startsWith('https://'), `Expected HTTPS imageUrl for ${product.id}`);
    assert.ok(!product.customVisual, `Expected real photo instead of customVisual for ${product.id}`);
    assert.ok(product.variants.length >= 1, `Expected variants for ${product.id}`);
    assert.ok(product.reviews.length >= 1, `Expected reviews for ${product.id}`);
  }
});

