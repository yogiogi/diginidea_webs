export type Locale = 'en' | 'id';

const localizedRoutes: [string, string][] = [
  ['/portfolio/', '/portofolio/'],
  ['/articles/', '/artikel/'],
  ['/contact/', '/kontak/'],
  ['/privacy/', '/privasi/'],
  ['/#pricing', '/#harga'],
  ['/#services', '/#layanan'],
];

export function localePath(path: string, locale: Locale): string {
  if (path.startsWith('#')) return path;
  const withoutLocale = path.replace(/^\/id(?=\/|$)/, '') || '/';
  const localized = localizedRoutes.reduce((current, [en, id]) => {
    const [from, to] = locale === 'en' ? [id, en] : [en, id];
    const base = from.endsWith('/') ? from.slice(0, -1) : from;
    if (current === base) return to;
    return current.startsWith(from) ? `${to}${current.slice(from.length)}` : current;
  }, withoutLocale);
  if (locale === 'en') return localized;
  return localized === '/' ? '/id/' : `/id${localized}`;
}

export function localeFromPath(pathname: string): Locale {
  return pathname === '/id' || pathname.startsWith('/id/') ? 'id' : 'en';
}
