export type ProductCategory =
  | 'Fashion & Apparel'
  | 'Electronics & Audio'
  | 'Home & Decor'
  | 'Beauty & Fragrance'
  | 'Jewelry & Watches'
  | 'Gourmet Pantry'
  | 'Books & Print'
  | 'Sports & Travel';

export type CategoryFilter = 'All' | ProductCategory;

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc' | 'name-asc';

export interface ProductVariant {
  id: string;
  name: string;
  swatchHex: string;
  sku: string;
  priceDeltaCents: number;
  stock: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  headline: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  brand: string;
  name: string;
  category: ProductCategory;
  shortNote: string;
  description: string;
  highlights: string[];
  material: string;
  dimensions: string;
  weight: string;
  origin: string;
  leadTime: string;
  warranty: string;
  returnPolicy: string;
  careInstructions: string;
  specs: ProductSpec[];
  inTheBox: string[];
  basePriceCents: number;
  compareAtPriceCents?: number;
  rating: number;
  reviewCount: number;
  reviews: ProductReview[];
  tag?: string;
  badgeTone?: 'gold' | 'emerald' | 'crimson' | 'sapphire';
  imageUrl?: string;
  customVisual?: 'steel-bookends' | 'art-monograph' | 'travel-weekender';
  imageAlt: string;
  featuredRank: number;
  variants: ProductVariant[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface PromoRule {
  code: string;
  percentOff: number;
  label: string;
  minSubtotalCents?: number;
}

export interface GiftCardRule {
  code: string;
  valueCents: number;
  label: string;
}

export type DeliveryMethodId =
  | 'standard'
  | 'express'
  | 'same-day'
  | 'pickup'
  | 'white-glove';

export interface DeliveryMethod {
  id: DeliveryMethodId;
  name: string;
  window: string;
  description: string;
  feeCents: number;
  freeThresholdCents?: number;
  requiresPickupLocation?: boolean;
  requiresSchedule?: boolean;
}

export type PaymentMethod =
  | 'card'
  | 'paypal'
  | 'apple-pay'
  | 'bnpl'
  | 'bank-transfer'
  | 'cod'
  | 'gift-card';

export interface PaymentMethodInfo {
  id: PaymentMethod;
  name: string;
  shortLabel: string;
  description: string;
  extraFeeCents?: number;
}

export interface CartTotals {
  itemCount: number;
  subtotalCents: number;
  discountCents: number;
  giftCardCreditCents: number;
  shippingCents: number;
  paymentFeeCents: number;
  totalCents: number;
  freeShippingRemainingCents: number;
  appliedPromo: PromoRule | null;
  appliedGiftCard: GiftCardRule | null;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethodInfo;
  bnplInstallmentCents: number;
}

export interface CheckoutFormValues {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  deliveryMethodId: DeliveryMethodId;
  pickupLocation?: string;
  preferredDeliveryDate?: string;
  preferredTimeSlot?: string;
  deliveryNotes?: string;
  paymentMethod: PaymentMethod;
  cardHolder?: string;
  cardLastFour?: string;
  cardExpiry?: string;
  paypalEmail?: string;
  bankReference?: string;
  giftCardCode?: string;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutFormValues, string>>;

export interface OrderLineItem {
  productId: string;
  brand: string;
  productName: string;
  variantId: string;
  variantName: string;
  sku: string;
  unitPriceCents: number;
  quantity: number;
  lineTotalCents: number;
}

export interface Order {
  orderNumber: string;
  createdAt: string;
  status: 'Confirmed — Preparing Shipment';
  customer: CheckoutFormValues;
  items: OrderLineItem[];
  subtotalCents: number;
  discountCents: number;
  giftCardCreditCents: number;
  shippingCents: number;
  paymentFeeCents: number;
  totalCents: number;
  promoCode: string | null;
  giftCardCode: string | null;
  deliveryMethodName: string;
  paymentMethodName: string;
  estimatedDelivery: string;
}
