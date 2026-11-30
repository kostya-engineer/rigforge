import { ru } from "./ru";

export type Locale = "ru" | "uz";
export const locale = "ru" satisfies Locale;
const intlLocales: Record<Locale, string> = { ru: "ru-UZ", uz: "uz-Latn-UZ" };
export const t = ru;

export function formatNumber(value: number, language: Locale = locale) {
  return new Intl.NumberFormat(intlLocales[language]).format(value);
}

export function money(value: number, language: Locale = locale) {
  return `${formatNumber(value, language)} UZS`;
}
