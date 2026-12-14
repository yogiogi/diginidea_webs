import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Cta } from '@/components/Cta';
import { articlesEn, siteEn, solutionsEn, wa } from '@/lib/content-en';
import { pageMeta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props['params']) => {
  const { slug } = await params;
  return articlesEn.find(article => article.slug === slug) ?? notFound();
};

export const dynamicParams = false;
export const generateStaticParams = () => articlesEn.map(article => ({ slug: article.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await find(params);
  return pageMeta(`/articles/${article.slug}/`, { title: article.title, description: article.desc }, 'article');
}

const formatDate = (date: string) => new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function Page({ params }: Props) {
  const article = await find(params);
  const url = `${siteEn.url}/articles/${article.slug}/`;
  const service = solutionsEn.find(item => item.slug === article.service);
  const words = [article.desc, ...article.body.flat()].join(' ').split(/\s+/).length;
  const others = articlesEn.filter(item => item.slug !== article.slug);
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: article.title, description: article.desc, inLanguage: 'en',
      datePublished: article.date, dateModified: article.updated, mainEntityOfPage: url, image: `${siteEn.url}/opengraph-image.png`,
      author: { '@type': 'Organization', name: siteEn.name, url: siteEn.url }, publisher: { '@id': `${siteEn.url}/#business` } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteEn.url },
      { '@type': 'ListItem', position: 2, name: 'Articles', item: `${siteEn.url}/articles/` },
      { '@type': 'ListItem', position: 3, name: article.title, item: url }] },
  ];
  return (
    <>
      <article className="wrap narrow prose">
        <nav aria-label="Breadcrumb" className="eyebrow crumbs"><Link href="/">Home</Link> / <Link href="/articles/">Articles</Link></nav>
        <h1>{article.title}</h1>
        <p className="meta">Updated <time dateTime={article.updated}>{formatDate(article.updated)}</time> · {Math.max(1, Math.round(words / 200))} min read</p>
        <p className="lead">{article.desc}</p>
        {article.body.map(([heading, paragraph]) => <section key={heading}><h2>{heading}</h2><p>{paragraph}</p></section>)}
        {service && (
          <aside className="card featured inline-cta">
            <p><b>Need help with your business?</b> Explore our <Link href={`/${service.slug}/`}>{service.title}</Link> service, or get in touch.</p>
            <a className="btn" href={wa(`Hi DiginIdea, I read "${article.title}" and would like to discuss a project.`)}>Ask on WhatsApp</a>
          </aside>
        )}
        {others.length > 0 && <section><h2>More guides</h2><ul className="list">{others.map(item => <li key={item.slug}><Link href={`/articles/${item.slug}/`}>{item.title}</Link></li>)}</ul></section>}
      </article>
      <Cta topic={article.title} locale="en" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
