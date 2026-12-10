const dictionaries = {
  sv: () => import("./dictionaries/sv.json").then((m) => m.default),
  no: () => import("./dictionaries/no.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
};

export type Locale = keyof typeof dictionaries;
export const locales = Object.keys(dictionaries) as Locale[];

export const hasLocale = (lang: string): lang is Locale => lang in dictionaries;

export const getDictionary = (lang: Locale) => dictionaries[lang]();
