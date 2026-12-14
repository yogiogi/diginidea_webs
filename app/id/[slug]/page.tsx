import type { Metadata } from 'next';
import { LocaleLink as Link } from '@/components/LocaleLink';
import { notFound } from 'next/navigation';
import { Cta } from '@/components/Cta';
import { Faq } from '@/components/Faq';
import { articles, pricing, site, solutions, steps, wa } from '@/lib/content';
import { PlanGrid } from '@/components/Pricing';
import { pageMeta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props['params']) => {
  const { slug } = await params;
  return solutions.find(x => x.slug === slug) ?? notFound();
};

export const dynamicParams = false;
export const generateStaticParams = () => solutions.map(x => ({ slug: x.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await find(params);
  return pageMeta(`/id/${s.slug}/`, { title: s.title, description: s.metaDesc });
}

export default async function Page({ params }: Props) {
  const s = await find(params);
  const article = articles.find(a => a.slug === s.related);
  const others = solutions.filter(x => x.slug !== s.slug);
  const group = pricing.find(g => g.key === s.pricing)!;
  const priced = group.plans.filter(p => p.price > 0);
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.metaDesc, serviceType: s.title,
      areaServed: [{ '@type': 'State', name: 'Bali' }, { '@type': 'Country', name: 'Indonesia' }],
      provider: { '@id': `${site.url}/#business` },
      ...(priced.length > 0 && { offers: priced.map(p => ({ '@type': 'Offer', name: p.name, priceCurrency: 'IDR',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: p.price, priceCurrency: 'IDR' } })) }) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${site.url}/id/` },
      { '@type': 'ListItem', position: 2, name: s.title, item: `${site.url}/id/${s.slug}/` }] },
  ];
  return (
    <>
      <section className="hero">
        <div className="wrap narrow">
          <nav aria-label="Breadcrumb" className="eyebrow crumbs"><Link href="/">Beranda</Link> / <span aria-current="page">{s.nav}</span></nav>
          <h1>{s.title}</h1>
          <p className="lead">{s.desc}</p>
          <div className="actions">
            <a className="btn big" href={wa(`Halo DiginIdea, saya ingin tanya soal ${s.title}.`)}>Konsultasi gratis via WhatsApp</a>
            <a className="btn ghost big" href="#paket">Lihat paket</a>
          </div>
          <p className="micro">Biaya dibahas sesuai kebutuhan · Desain disetujui dulu · Garansi bug</p>
        </div>
      </section>
      <section className="wrap narrow intro"><p>{s.intro}</p></section>
      <section className="wrap split top tight">
        <div className="card"><h2 className="h3big">Masalah yang sering muncul</h2><ul className="list cross">{s.pains.map(x => <li key={x}>{x}</li>)}</ul></div>
        <div className="card featured"><h2 className="h3big">Yang bisa kami buatkan</h2><ul className="list check">{s.features.map(x => <li key={x}>{x}</li>)}</ul>
          <a href="#paket">Lihat paket →</a></div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>Prosesnya sederhana</h2>
          <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>
      <section id="paket" className="wrap">
        <h2>Paket {group.label.toLowerCase()}</h2>
        <p className="sublead">{group.intro} Biaya dibahas setelah kebutuhan dan ruang lingkup proyek dipetakan.</p>
        <PlanGrid group={group} />
      </section>
      <Faq items={s.faq} />
      <section className="wrap narrow related">
        {article && <p><b>Bacaan terkait:</b> <Link href={`/artikel/${article.slug}/`}>{article.title}</Link></p>}
        <p><b>Layanan lain:</b> {others.map((x, i) => <span key={x.slug}>{i > 0 && ' · '}<Link href={`/${x.slug}/`}>{x.title}</Link></span>)}</p>
      </section>
      <Cta topic={s.title} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
