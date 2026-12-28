import type {
  DeliveryMethod,
  GiftCardRule,
  PaymentMethodInfo,
  ProductCategory,
  PromoRule,
} from '../types/shop';

export const MAX_HERO_IMAGE_URL =
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80';

export const FREE_SHIPPING_THRESHOLD_CENTS = 15000;

export const PICKUP_LOCATIONS = [
  'Grand Bazaar Flagship — 118 Mercer Arcade',
  'Harbor Gallery Smart Locker — Pier 4 West',
  'West End Atelier — 402 Kensington Walk',
];

export const DELIVERY_TIME_SLOTS = [
  '09:00 – 12:00 (Morning)',
  '12:00 – 15:00 (Midday)',
  '15:00 – 18:00 (Afternoon)',
  '18:00 – 21:00 (Evening)',
];

export const DELIVERY_METHODS: DeliveryMethod[] = [
  {
    id: 'standard',
    name: 'Standard Insured Courier',
    window: '3–5 business days',
    description: 'Tracked doorstep delivery in plastic-free molded packaging.',
    feeCents: 1200,
    freeThresholdCents: FREE_SHIPPING_THRESHOLD_CENTS,
  },
  {
    id: 'express',
    name: 'Express Air Priority',
    window: '1–2 business days',
    description: 'Next-flight regional dispatch with SMS signature alerts.',
    feeCents: 2400,
  },
  {
    id: 'same-day',
    name: 'Same-Day Local Messenger',
    window: 'Today within 4 hours',
    description: 'Direct bicycle or electric van courier for metro addresses.',
    feeCents: 3200,
  },
  {
    id: 'pickup',
    name: 'Boutique & Locker Pickup',
    window: 'Ready in 2 hours',
    description: 'Collect at our flagship galleries or 24/7 smart parcel lockers.',
    feeCents: 0,
    requiresPickupLocation: true,
  },
  {
    id: 'white-glove',
    name: 'White-Glove Scheduled Delivery',
    window: 'Pick your date & window',
    description: 'Room-of-choice placement, unboxing, and packaging removal.',
    feeCents: 4500,
    requiresSchedule: true,
  },
];

export const PAYMENT_METHODS: PaymentMethodInfo[] = [
  {
    id: 'card',
    name: 'Credit / Debit Card',
    shortLabel: 'Card',
    description: 'Visa, Mastercard, American Express & UnionPay.',
  },
  {
    id: 'paypal',
    name: 'PayPal Express',
    shortLabel: 'PayPal',
    description: 'Fast checkout linked to your PayPal email account.',
  },
  {
    id: 'apple-pay',
    name: 'Apple Pay / Express Wallet',
    shortLabel: 'Apple Pay',
    description: 'Touchless digital wallet authorization with zero card typing.',
  },
  {
    id: 'bnpl',
    name: 'Pay in 4 Installments',
    shortLabel: 'Pay in 4',
    description: 'Split total into 4 interest-free biweekly payments.',
  },
  {
    id: 'bank-transfer',
    name: 'Direct Bank Transfer / Wire',
    shortLabel: 'Bank Transfer',
    description: 'Reserve inventory for 48 hours while sending your transfer.',
  },
  {
    id: 'cod',
    name: 'Cash on Delivery (COD)',
    shortLabel: 'Cash on Delivery',
    description: 'Pay the courier directly in cash or mobile terminal upon arrival.',
    extraFeeCents: 400,
  },
  {
    id: 'gift-card',
    name: 'Gift Card / Store Voucher',
    shortLabel: 'Gift Card',
    description: 'Apply a voucher code (try GIFT50 for $50 credit).',
  },
];

export const PROMO_CODES: PromoRule[] = [
  {
    code: 'WELCOME10',
    percentOff: 10,
    label: '10% off your order',
  },
  {
    code: 'GRAND20',
    percentOff: 20,
    label: '20% off orders over $300',
    minSubtotalCents: 30000,
  },
  {
    code: 'STUDIO15',
    percentOff: 15,
    label: '15% off orders over $250',
    minSubtotalCents: 25000,
  },
];

export const GIFT_CARDS: GiftCardRule[] = [
  {
    code: 'GIFT50',
    valueCents: 5000,
    label: '$50 Gift Card credit',
  },
  {
    code: 'EMP100',
    valueCents: 10000,
    label: '$100 Emporium voucher',
  },
];

export interface DepartmentMeta {
  name: ProductCategory;
  shortLabel: string;
  tagline: string;
  accentBg: string;
  borderHex: string;
}

export const DEPARTMENTS: DepartmentMeta[] = [
  {
    name: 'Fashion & Apparel',
    shortLabel: 'Fashion',
    tagline: 'Velvet, silk & tailored cuts',
    accentBg: 'bg-[#3d1527]',
    borderHex: '#e7be6a',
  },
  {
    name: 'Electronics & Audio',
    shortLabel: 'Audio & Tech',
    tagline: 'Analog vinyl & precision gear',
    accentBg: 'bg-[#142544]',
    borderHex: '#e7be6a',
  },
  {
    name: 'Beauty & Fragrance',
    shortLabel: 'Fragrance',
    tagline: 'Oud, saffron & botanical oils',
    accentBg: 'bg-[#4f1d28]',
    borderHex: '#e7be6a',
  },
  {
    name: 'Jewelry & Watches',
    shortLabel: 'Watches',
    tagline: 'Mechanical dials & precious metal',
    accentBg: 'bg-[#1b3632]',
    borderHex: '#e7be6a',
  },
  {
    name: 'Gourmet Pantry',
    shortLabel: 'Gourmet',
    tagline: 'Single-origin coffee, honey & cacao',
    accentBg: 'bg-[#402811]',
    borderHex: '#e7be6a',
  },
  {
    name: 'Home & Decor',
    shortLabel: 'Home & Decor',
    tagline: 'Lighting, ceramics & heirloom linen',
    accentBg: 'bg-[#0e4d44]',
    borderHex: '#e7be6a',
  },
  {
    name: 'Books & Print',
    shortLabel: 'Books',
    tagline: 'Foil monographs & studio editions',
    accentBg: 'bg-[#2c193a]',
    borderHex: '#e7be6a',
  },
  {
    name: 'Sports & Travel',
    shortLabel: 'Travel',
    tagline: 'Weekenders & expedition carry',
    accentBg: 'bg-[#1a2e3f]',
    borderHex: '#e7be6a',
  },
];
