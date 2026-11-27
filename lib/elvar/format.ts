import type { Locale, Localized } from "./content";

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function formatNumber(value: number, lang: Locale): string {
  return new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en-US").format(value);
}

/** Whole Toman, localised digits and unit. */
export function formatPrice(value: number, lang: Locale): string {
  return lang === "fa"
    ? `${formatNumber(value, lang)} تومان`
    : `${formatNumber(value, lang)} Toman`;
}

export function pick(value: Localized, lang: Locale): string {
  return value[lang];
}

export function formatIndex(value: number, lang: Locale): string {
  return lang === "fa"
    ? toPersianDigits(String(value).padStart(2, "0"))
    : String(value).padStart(2, "0");
}
