import type { Metadata } from 'next';
import { ProjectList } from '@/components/Projects';
import { ndaNote } from '@/lib/content';
import { pageMeta } from '@/lib/seo';
import { Cta } from '@/components/Cta';

export const metadata: Metadata = pageMeta('/id/portofolio/', { title: 'Portofolio Aplikasi & Website', description: 'Contoh aplikasi mobile, website, dan dashboard yang pernah kami bangun untuk keuangan digital, logistik, pertanian, dan pariwisata Bali.' });

export default function Page() {
  return (
    <>
      <section className="wrap">
        <h1>Proyek yang pernah dibuat</h1>
        <p className="sublead">Aplikasi mobile, web, dan dashboard yang kami rancang dan bangun, dari keuangan digital sampai pariwisata Bali.</p>
        <ProjectList />
        <p className="note">{ndaNote}</p>
      </section>
      <Cta topic="proyek serupa untuk usaha saya" />
    </>
  );
}
