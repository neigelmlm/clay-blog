import type { Locale } from '../i18n/ui';

const isEn = (pathname: string) => pathname === '/en' || pathname.startsWith('/en/');

export const getLocaleFromUrl = (url: URL): Locale =>
  isEn(url.pathname) ? 'en' : 'zh';

// Build the equivalent path for the target locale. Default locale (zh) has no
// prefix; en is prefixed with /en.
export const localizePath = (path: string, locale: Locale): string => {
  let p = path;
  if (p === '/en') {
    p = '/';
  } else if (p.startsWith('/en/')) {
    p = p.slice(3);
  }
  if (locale === 'en') {
    if (p === '/') return '/en';
    return p.startsWith('/') ? `/en${p}` : `/en/${p}`;
  }
  return p;
};

// For <link rel="alternate" hreflang> / canonical switching.
export const absoluteLocalize = (base: string, path: string, locale: Locale): string => {
  const cleanBase = base.replace(/\/$/, '');
  const localized = localizePath(path, locale);
  return `${cleanBase}${localized}`;
};
