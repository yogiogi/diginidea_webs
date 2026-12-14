import type { MetadataRoute } from 'next';
import { articles, site, solutions } from '@/lib/content';
import { articlesEn, siteEn, solutionsEn } from '@/lib/content-en';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const latest = articlesEn.map(article => article.updated).sort().at(-1);
  const pages = [
    { url: '/', priority: 1, lastModified: latest },
    ...solutionsEn.map(solution => ({ url: `/${solution.slug}/`, priority: 0.9 })),
    { url: '/portfolio/', priority: 0.7 }, { url: '/contact/', priority: 0.7 },
    { url: '/articles/', priority: 0.6, lastModified: latest },
    ...articlesEn.map(article => ({ url: `/articles/${article.slug}/`, priority: 0.6, lastModified: article.updated })),
    { url: '/privacy/', priority: 0.2 },
    { url: '/id/', priority: 1, lastModified: latest },
    ...solutions.map(solution => ({ url: `/id/${solution.slug}/`, priority: 0.9 })),
    { url: '/id/portofolio/', priority: 0.7 }, { url: '/id/kontak/', priority: 0.7 },
    { url: '/id/artikel/', priority: 0.6, lastModified: latest },
    ...articles.map(article => ({ url: `/id/artikel/${article.slug}/`, priority: 0.6, lastModified: article.updated })),
    { url: '/id/privasi/', priority: 0.2 },
  ];
  return [
    ...pages.map(page => ({ ...page, url: (page.url.startsWith('/id/') ? site.url : siteEn.url) + page.url })),
  ];
}
