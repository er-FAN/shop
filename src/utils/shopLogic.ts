import {
  DELIVERY_METHODS,
  GIFT_CARDS,
  PAYMENT_METHODS,
  PROMO_CODES,
} from '../data/commerce';
import type {
  CartItem,
  CartTotals,
  CategoryFilter,
  CheckoutErrors,
  CheckoutFormValues,
  DeliveryMethod,
  DeliveryMethodId,
  GiftCardRule,
  Order,
  OrderLineItem,
  PaymentMethod,
  PaymentMethodInfo,
  Product,
  ProductVariant,
  PromoRule,
  SortOption,
} from '../types/shop';

export function formatCurrency(cents: number): string {
  const dollars = cents / 100;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(dollars);
}

export function getProductVariant(
  product: Product,
  variantId: string
): ProductVariant {
  return product.variants.find((variant) => variant.id === variantId) ?? product.variants[0];
}

export function getUnitPriceCents(product: Product, variant: ProductVariant): number {
  return Math.max(0, product.basePriceCents + variant.priceDeltaCents);
}

export function getDeliveryMethod(id: DeliveryMethodId): DeliveryMethod {
  return DELIVERY_METHODS.find((method) => method.id === id) ?? DELIVERY_METHODS[0];
}

export function getPaymentMethodInfo(id: PaymentMethod): PaymentMethodInfo {
  return PAYMENT_METHODS.find((method) => method.id === id) ?? PAYMENT_METHODS[0];
}

export function filterAndSortProducts(
  products: Product[],
  category: CategoryFilter,
  searchQuery: string,
  sort: SortOption
): Product[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const searchable = [
      product.brand,
      product.name,
      product.category,
      product.shortNote,
      product.material,
      product.description,
      ...product.highlights,
    ]
      .join(' ')
      .toLowerCase();
    return searchable.includes(normalizedQuery);
  });

  return [...filtered].sort((a, b) => {
    switch (sort) {
      case 'price-asc':
        return a.basePriceCents - b.basePriceCents;
      case 'price-desc':
        return b.basePriceCents - a.basePriceCents;
      case 'rating-desc':
        return b.rating - a.rating || b.reviewCount - a.reviewCount;
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'featured':
      default:
        return a.featuredRank - b.featuredRank;
    }
  });
}

export type PriceBucket = 'all' | 'under-100' | '100-300' | '300-1000' | 'over-1000';

export interface MarketplaceFilterOptions {
  category: CategoryFilter;
  searchQuery: string;
  sort: SortOption;
  priceBucket: PriceBucket;
  minRating: number;
  dealsOnly: boolean;
  expressOnly: boolean;
  savedOnly: boolean;
  wishlistIds: string[];
}

export function getPriceParts(cents: number): { whole: string; fraction: string } {
  const safeCents = Math.max(0, Math.round(cents));
  const dollars = Math.floor(safeCents / 100);
  const remainder = safeCents % 100;
  return {
    whole: new Intl.NumberFormat('en-US').format(dollars),
    fraction: String(remainder).padStart(2, '0'),
  };
}

export function getDiscountPercent(product: Product): number {
  if (!product.compareAtPriceCents || product.compareAtPriceCents <= product.basePriceCents) {
    return 0;
  }
  return Math.round(
    ((product.compareAtPriceCents - product.basePriceCents) / product.compareAtPriceCents) * 100
  );
}

export function filterMarketplaceProducts(
  products: Product[],
  options: MarketplaceFilterOptions
): Product[] {
  const base = filterAndSortProducts(
    products,
    options.category,
    options.searchQuery,
    options.sort
  );

  return base.filter((product) => {
    if (options.dealsOnly && getDiscountPercent(product) === 0) {
      return false;
    }
    if (options.minRating > 0 && product.rating < options.minRating) {
      return false;
    }
    if (options.expressOnly && product.basePriceCents < 15000) {
      return false;
    }
    if (options.savedOnly && !options.wishlistIds.includes(product.id)) {
      return false;
    }
    switch (options.priceBucket) {
      case 'under-100':
        return product.basePriceCents < 10000;
      case '100-300':
        return product.basePriceCents >= 10000 && product.basePriceCents <= 30000;
      case '300-1000':
        return product.basePriceCents > 30000 && product.basePriceCents <= 100000;
      case 'over-1000':
        return product.basePriceCents > 100000;
      case 'all':
      default:
        return true;
    }
  });
}

export function addItemToCart(
  cart: CartItem[],
  product: Product,
  variantId: string,
  quantityToAdd = 1
): CartItem[] {
  const variant = getProductVariant(product, variantId);
  const safeAdd = Math.max(1, Math.floor(quantityToAdd));
  const existingIndex = cart.findIndex(
    (item) => item.productId === product.id && item.variantId === variant.id
  );

  if (existingIndex === -1) {
    return [
      ...cart,
      {
        productId: product.id,
        variantId: variant.id,
        quantity: Math.min(safeAdd, variant.stock),
      },
    ];
  }

  return cart.map((item, idx) => {
    if (idx !== existingIndex) {
      return item;
    }
    const nextQty = Math.min(item.quantity + safeAdd, variant.stock);
    return { ...item, quantity: nextQty };
  });
}

export function updateCartItemQuantity(
  cart: CartItem[],
  products: Product[],
  productId: string,
  variantId: string,
  nextQuantity: number
): CartItem[] {
  if (nextQuantity <= 0) {
    return removeCartItem(cart, productId, variantId);
  }

  const product = products.find((p) => p.id === productId);
  const maxStock = product ? getProductVariant(product, variantId).stock : nextQuantity;

  return cart.map((item) => {
    if (item.productId === productId && item.variantId === variantId) {
      return { ...item, quantity: Math.min(Math.floor(nextQuantity), maxStock) };
    }
    return item;
  });
}

export function removeCartItem(
  cart: CartItem[],
  productId: string,
  variantId: string
): CartItem[] {
  return cart.filter(
    (item) => !(item.productId === productId && item.variantId === variantId)
  );
}

export function resolvePromoCode(
  rawCode: string,
  subtotalCents: number,
  rules: PromoRule[] = PROMO_CODES
): { promo: PromoRule | null; error: string | null } {
  const code = rawCode.trim().toUpperCase();
  if (!code) {
    return { promo: null, error: 'Enter a promo code to apply.' };
  }

  const matched = rules.find((rule) => rule.code === code);
  if (!matched) {
    return { promo: null, error: `Code "${code}" is not recognized.` };
  }

  if (matched.minSubtotalCents && subtotalCents < matched.minSubtotalCents) {
    return {
      promo: null,
      error: `${code} requires a subtotal of ${formatCurrency(matched.minSubtotalCents)}.`,
    };
  }

  return { promo: matched, error: null };
}

export function resolveGiftCardCode(
  rawCode: string,
  cards: GiftCardRule[] = GIFT_CARDS
): { giftCard: GiftCardRule | null; error: string | null } {
  const code = rawCode.trim().toUpperCase();
  if (!code) {
    return { giftCard: null, error: 'Enter a gift card code (try GIFT50).' };
  }

  const matched = cards.find((card) => card.code === code);
  if (!matched) {
    return { giftCard: null, error: `Gift card "${code}" was not found.` };
  }

  return { giftCard: matched, error: null };
}

export function calculateCartTotals(
  cart: CartItem[],
  products: Product[],
  appliedPromoCode: string | null,
  deliveryMethodId: DeliveryMethodId = 'standard',
  paymentMethodId: PaymentMethod = 'card',
  appliedGiftCardCode: string | null = null,
  rules: PromoRule[] = PROMO_CODES
): CartTotals {
  let itemCount = 0;
  let subtotalCents = 0;

  for (const item of cart) {
    const product = products.find((p) => p.id === item.productId);
    if (!product) {
      continue;
    }
    const variant = getProductVariant(product, item.variantId);
    const unitPrice = getUnitPriceCents(product, variant);
    itemCount += item.quantity;
    subtotalCents += unitPrice * item.quantity;
  }

  const deliveryMethod = getDeliveryMethod(deliveryMethodId);
  const paymentMethod = getPaymentMethodInfo(paymentMethodId);

  const promoResult = appliedPromoCode
    ? resolvePromoCode(appliedPromoCode, subtotalCents, rules)
    : { promo: null, error: null };

  const appliedPromo = promoResult.promo;
  const discountCents = appliedPromo
    ? Math.round((subtotalCents * appliedPromo.percentOff) / 100)
    : 0;

  const discountedSubtotal = Math.max(0, subtotalCents - discountCents);

  const freeThreshold = deliveryMethod.freeThresholdCents;
  const qualifiesForFreeShipping =
    itemCount > 0 && freeThreshold !== undefined && discountedSubtotal >= freeThreshold;

  const shippingCents =
    itemCount === 0
      ? 0
      : qualifiesForFreeShipping
        ? 0
        : deliveryMethod.feeCents;

  const standardThreshold = getDeliveryMethod('standard').freeThresholdCents ?? 15000;
  const freeShippingRemainingCents =
    itemCount === 0 || discountedSubtotal >= standardThreshold
      ? 0
      : Math.max(0, standardThreshold - discountedSubtotal);

  const paymentFeeCents = itemCount === 0 ? 0 : paymentMethod.extraFeeCents ?? 0;

  const giftCardResult = appliedGiftCardCode
    ? resolveGiftCardCode(appliedGiftCardCode)
    : { giftCard: null, error: null };
  const appliedGiftCard = giftCardResult.giftCard;
  const preGiftTotal = discountedSubtotal + shippingCents + paymentFeeCents;
  const giftCardCreditCents = appliedGiftCard
    ? Math.min(preGiftTotal, appliedGiftCard.valueCents)
    : 0;

  const totalCents = Math.max(0, preGiftTotal - giftCardCreditCents);
  const bnplInstallmentCents = Math.ceil(totalCents / 4);

  return {
    itemCount,
    subtotalCents,
    discountCents,
    giftCardCreditCents,
    shippingCents,
    paymentFeeCents,
    totalCents,
    freeShippingRemainingCents,
    appliedPromo,
    appliedGiftCard,
    deliveryMethod,
    paymentMethod,
    bnplInstallmentCents,
  };
}

export function validateCheckoutForm(values: CheckoutFormValues): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 7) {
    errors.phone = 'Please enter a reachable phone number.';
  }

  const method = getDeliveryMethod(values.deliveryMethodId);
  if (method.requiresPickupLocation) {
    if (!values.pickupLocation || values.pickupLocation.trim().length < 3) {
      errors.pickupLocation = 'Choose a pickup gallery or smart locker location.';
    }
  } else {
    if (values.address.trim().length < 5) {
      errors.address = 'Please enter your street address.';
    }
    if (values.city.trim().length < 2) {
      errors.city = 'Please enter your city.';
    }
    if (values.postalCode.trim().length < 3) {
      errors.postalCode = 'Please enter a postal code.';
    }
  }

  if (method.requiresSchedule) {
    if (!values.preferredDeliveryDate) {
      errors.preferredDeliveryDate = 'Select a preferred delivery date.';
    }
    if (!values.preferredTimeSlot) {
      errors.preferredTimeSlot = 'Select a preferred arrival time window.';
    }
  }

  switch (values.paymentMethod) {
    case 'card': {
      const cardDigits = (values.cardLastFour ?? '').replace(/\D/g, '');
      if (cardDigits.length < 4) {
        errors.cardLastFour = 'Enter the last 4 digits of your card.';
      }
      if (!values.cardHolder || values.cardHolder.trim().length < 2) {
        errors.cardHolder = 'Enter the cardholder name.';
      }
      break;
    }
    case 'paypal': {
      if (!values.paypalEmail || !emailPattern.test(values.paypalEmail.trim())) {
        errors.paypalEmail = 'Enter a valid PayPal account email.';
      }
      break;
    }
    case 'bank-transfer': {
      if (!values.bankReference || values.bankReference.trim().length < 4) {
        errors.bankReference = 'Enter a sender name or transfer reference (min 4 characters).';
      }
      break;
    }
    case 'gift-card': {
      const check = resolveGiftCardCode(values.giftCardCode ?? '');
      if (!check.giftCard) {
        errors.giftCardCode = check.error ?? 'Enter a valid gift card code (try GIFT50 or EMP100).';
      }
      break;
    }
    case 'apple-pay':
    case 'bnpl':
    case 'cod':
    default:
      break;
  }

  return errors;
}

export function buildOrderRecord(
  cart: CartItem[],
  products: Product[],
  customer: CheckoutFormValues,
  appliedPromoCode: string | null,
  appliedGiftCardCode: string | null,
  existingOrderCount: number,
  now: Date = new Date()
): Order {
  const effectiveGiftCard =
    customer.paymentMethod === 'gift-card' && customer.giftCardCode
      ? customer.giftCardCode
      : appliedGiftCardCode;

  const totals = calculateCartTotals(
    cart,
    products,
    appliedPromoCode,
    customer.deliveryMethodId,
    customer.paymentMethod,
    effectiveGiftCard
  );

  const items: OrderLineItem[] = [];
  for (const item of cart) {
    const product = products.find((p) => p.id === item.productId);
    if (!product) {
      continue;
    }
    const variant = getProductVariant(product, item.variantId);
    const unitPriceCents = getUnitPriceCents(product, variant);
    items.push({
      productId: product.id,
      brand: product.brand,
      productName: product.name,
      variantId: variant.id,
      variantName: variant.name,
      sku: variant.sku,
      unitPriceCents,
      quantity: item.quantity,
      lineTotalCents: unitPriceCents * item.quantity,
    });
  }

  const orderSeq = 2081 + existingOrderCount;
  let estimatedDelivery = '';
  if (customer.deliveryMethodId === 'same-day') {
    estimatedDelivery = 'Today within 4 hours';
  } else if (customer.deliveryMethodId === 'pickup') {
    estimatedDelivery = 'Ready in 2 hours';
  } else if (customer.deliveryMethodId === 'white-glove' && customer.preferredDeliveryDate) {
    estimatedDelivery = `${customer.preferredDeliveryDate} · ${customer.preferredTimeSlot ?? 'Scheduled'}`;
  } else {
    const daysToAdd = customer.deliveryMethodId === 'express' ? 2 : 5;
    const deliveryDate = new Date(now.getTime() + daysToAdd * 24 * 60 * 60 * 1000);
    estimatedDelivery = deliveryDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  }

  return {
    orderNumber: String(orderSeq),
    createdAt: now.toISOString(),
    status: 'Confirmed — Preparing Shipment',
    customer,
    items,
    subtotalCents: totals.subtotalCents,
    discountCents: totals.discountCents,
    giftCardCreditCents: totals.giftCardCreditCents,
    shippingCents: totals.shippingCents,
    paymentFeeCents: totals.paymentFeeCents,
    totalCents: totals.totalCents,
    promoCode: totals.appliedPromo?.code ?? null,
    giftCardCode: totals.appliedGiftCard?.code ?? null,
    deliveryMethodName: totals.deliveryMethod.name,
    paymentMethodName: totals.paymentMethod.name,
    estimatedDelivery,
  };
}
