import type { Metadata } from 'next';
import { LocaleLink as Link } from '@/components/LocaleLink';
import { articles } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/id/artikel/', { title: 'Artikel & Panduan untuk Pemilik Usaha', description: 'Panduan praktis membuat aplikasi dan website untuk pemilik usaha: biaya, cara memilih, dan tips menghemat anggaran.' });

export default function Page() {
  return (
    <section className="wrap">
      <h1>Panduan untuk pemilik usaha</h1>
      <div className="grid">
        {articles.map(a => <Link className="card link" key={a.slug} href={`/artikel/${a.slug}/`}><h2 className="h3">{a.title}</h2><p>{a.desc}</p><span>Baca →</span></Link>)}
      </div>
    </section>
  );
}
