import type { Metadata } from 'next';
import { site } from './content';
import { localePath } from './i18n';

/** Canonical + Open Graph per halaman. openGraph di halaman anak mengganti milik layout, jadi field dasarnya diulang di sini. */
export function pageMeta(path: string, m: Omit<Metadata, 'alternates' | 'openGraph'> = {}, type: 'website' | 'article' = 'website'): Metadata {
  const isIndonesian = path === '/id/' || path.startsWith('/id/');
  return { ...m, alternates: { canonical: path, languages: {
    'en-US': localePath(path, 'en'),
    'id-ID': localePath(path, 'id'),
  } },
    openGraph: { type, locale: isIndonesian ? 'id_ID' : 'en_US', siteName: site.name, url: path,
      ...(typeof m.title === 'string' && { title: m.title }), ...(typeof m.description === 'string' && { description: m.description }) } };
}
