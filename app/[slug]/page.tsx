import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Cta } from '@/components/Cta';
import { Faq } from '@/components/Faq';
import { PlanGrid } from '@/components/Pricing';
import { articlesEn, pricingEn, siteEn, solutionsEn, stepsEn, wa } from '@/lib/content-en';
import { pageMeta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props['params']) => {
  const { slug } = await params;
  return solutionsEn.find(solution => solution.slug === slug) ?? notFound();
};

export const dynamicParams = false;
export const generateStaticParams = () => solutionsEn.map(solution => ({ slug: solution.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const solution = await find(params);
  return pageMeta(`/${solution.slug}/`, { title: solution.title, description: solution.metaDesc });
}

export default async function Page({ params }: Props) {
  const solution = await find(params);
  const article = articlesEn.find(item => item.slug === solution.related);
  const others = solutionsEn.filter(item => item.slug !== solution.slug);
  const group = pricingEn.find(item => item.key === solution.pricing)!;
  const priced = group.plans.filter(plan => plan.price > 0);
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Service', name: solution.title, description: solution.metaDesc, serviceType: solution.title,
      areaServed: [{ '@type': 'State', name: 'Bali' }, { '@type': 'Country', name: 'Indonesia' }],
      provider: { '@id': `${siteEn.url}/#business` },
      ...(priced.length > 0 && { offers: priced.map(plan => ({ '@type': 'Offer', name: plan.name, priceCurrency: 'IDR',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: plan.price, priceCurrency: 'IDR' } })) }) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteEn.url },
      { '@type': 'ListItem', position: 2, name: solution.title, item: `${siteEn.url}/${solution.slug}/` }] },
  ];
  return (
    <>
      <section className="hero">
        <div className="wrap narrow">
          <nav aria-label="Breadcrumb" className="eyebrow crumbs"><Link href="/">Home</Link> / <span aria-current="page">{solution.nav}</span></nav>
          <h1>{solution.title}</h1>
          <p className="lead">{solution.desc}</p>
          <div className="actions">
            <a className="btn big" href={wa(`Hi DiginIdea, I would like to ask about ${solution.title}.`)}>Book a free consultation on WhatsApp</a>
            <a className="btn ghost big" href="#plans">View plans</a>
          </div>
          <p className="micro">Discuss costs based on your needs · Approve the design first · Bug-fix support</p>
        </div>
      </section>
      <section className="wrap narrow intro"><p>{solution.intro}</p></section>
      <section className="wrap split top tight">
        <div className="card"><h2 className="h3big">Common challenges</h2><ul className="list cross">{solution.pains.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div className="card featured"><h2 className="h3big">What we can build</h2><ul className="list check">{solution.features.map(item => <li key={item}>{item}</li>)}</ul>
          <a href="#plans">View plans →</a></div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>A straightforward process</h2>
          <ol className="steps">{stepsEn.map(([title, detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}</ol>
        </div>
      </section>
      <section id="plans" className="wrap">
        <h2>{group.label} plans</h2>
        <p className="sublead">{group.intro} We discuss costs after mapping your requirements and project scope.</p>
        <PlanGrid group={group} locale="en" />
      </section>
      <Faq items={solution.faq} locale="en" />
      <section className="wrap narrow related">
        {article && <p><b>Related reading:</b> <Link href={`/articles/${article.slug}/`}>{article.title}</Link></p>}
        <p><b>Other services:</b> {others.map((item, index) => <span key={item.slug}>{index > 0 && ' · '}<Link href={`/${item.slug}/`}>{item.title}</Link></span>)}</p>
      </section>
      <Cta topic={solution.title} locale="en" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
