import type { Metadata } from 'next';
import Link from 'next/link';
import { articlesEn } from '@/lib/content-en';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/articles/', {
  title: 'Articles & Guides for Business Owners',
  description: 'Practical guides to business apps and websites, including costs, choosing the right solution, and managing your budget.',
});

export default function Page() {
  return (
    <section className="wrap">
      <h1>Guides for business owners</h1>
      <div className="grid">
        {articlesEn.map(article => <Link className="card link" key={article.slug} href={`/articles/${article.slug}/`}><h2 className="h3">{article.title}</h2><p>{article.desc}</p><span>Read →</span></Link>)}
      </div>
    </section>
  );
}
