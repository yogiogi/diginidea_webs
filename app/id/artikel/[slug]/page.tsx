import type { Metadata } from 'next';
import { LocaleLink as Link } from '@/components/LocaleLink';
import { notFound } from 'next/navigation';
import { Cta } from '@/components/Cta';
import { articles, site, solutions, wa } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props['params']) => {
  const { slug } = await params;
  return articles.find(x => x.slug === slug) ?? notFound();
};

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(x => ({ slug: x.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await find(params);
  return pageMeta(`/id/artikel/${a.slug}/`, { title: a.title, description: a.desc }, 'article');
}

const fmt = (d: string) => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function Page({ params }: Props) {
  const a = await find(params);
  const url = `${site.url}/id/artikel/${a.slug}/`;
  const service = solutions.find(s => s.slug === a.service);
  const words = [a.desc, ...a.body.flat()].join(' ').split(/\s+/).length;
  const others = articles.filter(x => x.slug !== a.slug);
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.desc, inLanguage: 'id-ID',
      datePublished: a.date, dateModified: a.updated, mainEntityOfPage: url, image: `${site.url}/opengraph-image.png`,
      author: { '@type': 'Organization', name: site.name, url: site.url }, publisher: { '@id': `${site.url}/#business` } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${site.url}/id/` },
      { '@type': 'ListItem', position: 2, name: 'Artikel', item: `${site.url}/id/artikel/` },
      { '@type': 'ListItem', position: 3, name: a.title, item: url }] },
  ];
  return (
    <>
      <article className="wrap narrow prose">
        <nav aria-label="Breadcrumb" className="eyebrow crumbs"><Link href="/">Beranda</Link> / <Link href="/artikel/">Artikel</Link></nav>
        <h1>{a.title}</h1>
        <p className="meta">Diperbarui <time dateTime={a.updated}>{fmt(a.updated)}</time> · {Math.max(1, Math.round(words / 200))} menit baca</p>
        <p className="lead">{a.desc}</p>
        {a.body.map(([h, p]) => <section key={h}><h2>{h}</h2><p>{p}</p></section>)}
        {service && (
          <aside className="card featured inline-cta">
            <p><b>Butuh bantuan untuk usaha Anda?</b> Kami bisa membantu lewat layanan <Link href={`/${service.slug}/`}>{service.title}</Link>, atau langsung konsultasi gratis.</p>
            <a className="btn" href={wa(`Halo DiginIdea, saya baru membaca artikel "${a.title}" dan ingin konsultasi.`)}>Tanya via WhatsApp</a>
          </aside>
        )}
        {others.length > 0 && <section><h2>Baca juga</h2><ul className="list">{others.map(o => <li key={o.slug}><Link href={`/artikel/${o.slug}/`}>{o.title}</Link></li>)}</ul></section>}
      </article>
      <Cta topic={a.title} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
