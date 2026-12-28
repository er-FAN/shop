import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import {
  CITY_FA,
  DELIVERY_FA,
  DEPARTMENT_FA,
  ORDER_STATUS_FA,
  PAYMENT_FA,
  PICKUP_LOCATIONS_FA,
  PRODUCT_NAME_FA,
  PROMO_LABEL_FA,
  SPEC_LABEL_FA,
  TAG_FA,
  TIME_SLOTS_FA,
} from '../i18n/faCatalog';
import { TRANSLATIONS, type Translations } from '../i18n/translations';
import type { DeliveryMethod, PaymentMethodInfo, Product, ProductCategory } from '../types/shop';
import { formatPrice, localizeDigits, type Language } from '../utils/i18n';
import { loadLanguage, saveLanguage } from '../utils/storage';

interface LanguageContextValue {
  lang: Language;
  isRtl: boolean;
  setLang: (next: Language) => void;
  toggleLang: () => void;
  t: Translations;
  num: (value: string | number) => string;
  price: (cents: number) => string;
  deptName: (category: ProductCategory) => string;
  deptShort: (category: ProductCategory, fallback: string) => string;
  productName: (product: Product) => string;
  productNameById: (id: string, fallback: string) => string;
  tagLabel: (tag?: string) => string | undefined;
  specLabel: (label: string) => string;
  deliveryInfo: (method: DeliveryMethod) => { name: string; window: string; description: string };
  deliveryNameById: (id: string, fallback: string) => string;
  paymentInfo: (method: PaymentMethodInfo) => {
    name: string;
    shortLabel: string;
    description: string;
  };
  paymentNameById: (id: string, fallback: string) => string;
  pickupLabel: (loc: string) => string;
  timeSlotLabel: (slot: string) => string;
  promoLabel: (code: string, fallback: string) => string;
  statusLabel: (status: string) => string;
  cityLabel: (city: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => loadLanguage());

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    saveLanguage(lang);
  }, [lang]);

  const value = useMemo<LanguageContextValue>(() => {
    const isRtl = lang === 'fa';
    const t = TRANSLATIONS[lang];

    return {
      lang,
      isRtl,
      setLang: setLangState,
      toggleLang: () => setLangState((prev) => (prev === 'en' ? 'fa' : 'en')),
      t,
      num: (v) => localizeDigits(v, lang),
      price: (cents) => formatPrice(cents, lang),
      deptName: (category) => (isRtl ? DEPARTMENT_FA[category]?.name ?? category : category),
      deptShort: (category, fallback) =>
        isRtl ? DEPARTMENT_FA[category]?.shortLabel ?? fallback : fallback,
      productName: (product) => (isRtl ? PRODUCT_NAME_FA[product.id] ?? product.name : product.name),
      productNameById: (id, fallback) => (isRtl ? PRODUCT_NAME_FA[id] ?? fallback : fallback),
      tagLabel: (tag) => {
        if (!tag) return undefined;
        return isRtl ? TAG_FA[tag] ?? tag : tag;
      },
      specLabel: (label) => (isRtl ? SPEC_LABEL_FA[label] ?? label : label),
      deliveryInfo: (method) =>
        isRtl && DELIVERY_FA[method.id]
          ? DELIVERY_FA[method.id]
          : { name: method.name, window: method.window, description: method.description },
      deliveryNameById: (id, fallback) =>
        isRtl && id in DELIVERY_FA
          ? DELIVERY_FA[id as keyof typeof DELIVERY_FA].name
          : fallback,
      paymentInfo: (method) =>
        isRtl && PAYMENT_FA[method.id]
          ? PAYMENT_FA[method.id]
          : { name: method.name, shortLabel: method.shortLabel, description: method.description },
      paymentNameById: (id, fallback) =>
        isRtl && id in PAYMENT_FA
          ? PAYMENT_FA[id as keyof typeof PAYMENT_FA].name
          : fallback,
      pickupLabel: (loc) => (isRtl ? PICKUP_LOCATIONS_FA[loc] ?? loc : loc),
      timeSlotLabel: (slot) => (isRtl ? TIME_SLOTS_FA[slot] ?? slot : slot),
      promoLabel: (code, fallback) => (isRtl ? PROMO_LABEL_FA[code] ?? fallback : fallback),
      statusLabel: (status) => (isRtl ? ORDER_STATUS_FA[status] ?? status : status),
      cityLabel: (city) => (isRtl ? CITY_FA[city] ?? city : city),
    };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
