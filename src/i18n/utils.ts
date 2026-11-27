import de from './de.json';
import en from './en.json';
import tr from './tr.json';
import ar from './ar.json';
import fr from './fr.json';
import es from './es.json';
import pt from './pt.json';

/**
 * label: the language in its own name (for the switcher)
 * intl:  locale for number/currency formatting (Latin digits for Arabic, matching the hours)
 * og:    og:locale value; hreflang: value for <link rel="alternate">
 */
export const languages = {
  de: { label: 'Deutsch',   short: 'DE', dir: 'ltr', intl: 'de-DE',          og: 'de_DE', hreflang: 'de' },
  en: { label: 'English',   short: 'EN', dir: 'ltr', intl: 'en-GB',          og: 'en_GB', hreflang: 'en' },
  tr: { label: 'Türkçe',    short: 'TR', dir: 'ltr', intl: 'tr-TR',          og: 'tr_TR', hreflang: 'tr' },
  ar: { label: 'العربية',   short: 'AR', dir: 'rtl', intl: 'ar-u-nu-latn',   og: 'ar_AR', hreflang: 'ar' },
  fr: { label: 'Français',  short: 'FR', dir: 'ltr', intl: 'fr-FR',          og: 'fr_FR', hreflang: 'fr' },
  es: { label: 'Español',   short: 'ES', dir: 'ltr', intl: 'es-ES',          og: 'es_ES', hreflang: 'es' },
  pt: { label: 'Português', short: 'PT', dir: 'ltr', intl: 'pt-PT',          og: 'pt_PT', hreflang: 'pt' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'de';
export const langs = Object.keys(languages) as Lang[];

type Dict = typeof de;
// Typed as Dict so a missing or renamed key in any language fails the type check.
const dictionaries: Record<Lang, Dict> = { de, en, tr, ar, fr, es, pt };

/** Site base path without trailing slash: '' at a domain root, '/sonneninsel' on GitHub Pages. */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** A root-relative path with the base in front: withBase('/brand/sun.svg'). */
export const withBase = (path: string) => `${BASE}${path}`;

export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.slice(BASE.length).split('/');
  return (seg in languages ? seg : defaultLang) as Lang;
}

export function useTranslations(lang: Lang): Dict {
  return dictionaries[lang] ?? dictionaries[defaultLang];
}

/** Replace {name} tokens in a string. */
export function fill(str: string, vars: Record<string, string>) {
  return str.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
}

/** Path of a page in a given language: '/' → '/', '/en/'. */
export function localePath(lang: Lang, path = '/') {
  return withBase(lang === defaultLang ? path : `/${lang}${path}`);
}

/** Legal pages exist in German only (the binding version). */
export function legalPath(path: '/impressum/' | '/datenschutz/' | '/bildnachweis/') {
  return withBase(path);
}
