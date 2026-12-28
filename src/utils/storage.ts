import { SAMPLE_ORDERS } from '../data/sampleOrders';
import type { CartItem, Order } from '../types/shop';

const CART_STORAGE_KEY = 'kanso_goods_cart_v2';
const WISHLIST_STORAGE_KEY = 'kanso_goods_wishlist_v2';
const ORDERS_STORAGE_KEY = 'kanso_goods_orders_v2';
const PROMO_STORAGE_KEY = 'kanso_goods_promo_v2';
const GIFT_CARD_STORAGE_KEY = 'kanso_goods_gift_v2';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing write failures
  }
}

export function loadCart(): CartItem[] {
  const parsed = readJson<unknown>(CART_STORAGE_KEY, []);
  return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
}

export function saveCart(cart: CartItem[]): void {
  writeJson(CART_STORAGE_KEY, cart);
}

export function loadWishlist(): string[] {
  const parsed = readJson<unknown>(WISHLIST_STORAGE_KEY, []);
  return Array.isArray(parsed) ? (parsed as string[]) : [];
}

export function saveWishlist(ids: string[]): void {
  writeJson(WISHLIST_STORAGE_KEY, ids);
}

export function loadOrders(): Order[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (raw === null) {
      return SAMPLE_ORDERS;
    }
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as Order[]) : SAMPLE_ORDERS;
  } catch {
    return SAMPLE_ORDERS;
  }
}

export function saveOrders(orders: Order[]): void {
  writeJson(ORDERS_STORAGE_KEY, orders);
}

export function loadPromoCode(): string | null {
  try {
    const value = window.localStorage.getItem(PROMO_STORAGE_KEY);
    return value && value.trim().length > 0 ? value : null;
  } catch {
    return null;
  }
}

export function savePromoCode(code: string | null): void {
  try {
    if (code) {
      window.localStorage.setItem(PROMO_STORAGE_KEY, code);
    } else {
      window.localStorage.removeItem(PROMO_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function loadGiftCardCode(): string | null {
  try {
    const value = window.localStorage.getItem(GIFT_CARD_STORAGE_KEY);
    return value && value.trim().length > 0 ? value : null;
  } catch {
    return null;
  }
}

export function saveGiftCardCode(code: string | null): void {
  try {
    if (code) {
      window.localStorage.setItem(GIFT_CARD_STORAGE_KEY, code);
    } else {
      window.localStorage.removeItem(GIFT_CARD_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export interface DeliveryLocation {
  city: string;
  postalCode: string;
}

const LOCATION_STORAGE_KEY = 'kanso_goods_location_v2';

export function loadDeliveryLocation(): DeliveryLocation {
  const parsed = readJson<Partial<DeliveryLocation>>(LOCATION_STORAGE_KEY, {});
  return {
    city: typeof parsed.city === 'string' && parsed.city.trim() ? parsed.city : 'New York',
    postalCode:
      typeof parsed.postalCode === 'string' && parsed.postalCode.trim()
        ? parsed.postalCode
        : '10012',
  };
}

export function saveDeliveryLocation(location: DeliveryLocation): void {
  writeJson(LOCATION_STORAGE_KEY, location);
}

const LANGUAGE_STORAGE_KEY = 'kanso_goods_lang_v2';

export function loadLanguage(): 'en' | 'fa' {
  try {
    const value = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return value === 'fa' ? 'fa' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(lang: 'en' | 'fa'): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}
