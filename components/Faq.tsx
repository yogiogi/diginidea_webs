export function Faq({ items, locale = 'id' }: { items: string[][]; locale?: 'en' | 'id' }) {
  const en = locale === 'en';
  const ld = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  return (
    <section className="wrap narrow">
      <h2>{en ? 'Frequently asked questions' : 'Pertanyaan umum'}</h2>
      {items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}
