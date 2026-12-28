export type Language = 'en' | 'fa';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function localizeDigits(value: string | number, lang: Language): string {
  const str = String(value);
  return lang === 'fa' ? toPersianDigits(str) : str;
}

export function formatLocalizedNumber(value: number, lang: Language): string {
  const formatted = value.toLocaleString('en-US');
  return lang === 'fa' ? toPersianDigits(formatted.replace(/,/g, '٬')) : formatted;
}

export function formatPrice(cents: number, lang: Language): string {
  const dollars = cents / 100;
  const isWhole = cents % 100 === 0;
  const formatted = dollars.toLocaleString('en-US', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: isWhole ? 0 : 2,
  });
  if (lang === 'fa') {
    const localized = toPersianDigits(formatted.replace(/,/g, '٬'));
    return `${localized} دلار`;
  }
  return `$${formatted}`;
}

export function getLocalizedPriceParts(
  cents: number,
  lang: Language
): { symbol: string; whole: string; fraction: string } {
  const abs = Math.abs(cents);
  const wholeNum = Math.floor(abs / 100);
  const fractionNum = abs % 100;
  const wholeStr = wholeNum.toLocaleString('en-US');
  const fractionStr = String(fractionNum).padStart(2, '0');

  if (lang === 'fa') {
    return {
      symbol: 'دلار',
      whole: toPersianDigits(wholeStr.replace(/,/g, '٬')),
      fraction: toPersianDigits(fractionStr),
    };
  }
  return {
    symbol: '$',
    whole: wholeStr,
    fraction: fractionStr,
  };
}
