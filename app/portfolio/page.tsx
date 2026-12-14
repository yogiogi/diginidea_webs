import type { Metadata } from 'next';
import { ProjectList } from '@/components/Projects';
import { ndaNoteEn } from '@/lib/content-en';
import { pageMeta } from '@/lib/seo';
import { Cta } from '@/components/Cta';

export const metadata: Metadata = pageMeta('/portfolio/', {
  title: 'App & Website Portfolio',
  description: 'Selected mobile apps, websites, and dashboards built for digital finance, logistics, agriculture, and tourism.',
});

export default function Page() {
  return (
    <>
      <section className="wrap">
        <h1>Selected projects</h1>
        <p className="sublead">Mobile apps, websites, and dashboards designed and built for sectors ranging from digital finance to tourism.</p>
        <ProjectList locale="en" />
        <p className="note">{ndaNoteEn}</p>
      </section>
      <Cta topic="a similar project for my business" locale="en" />
    </>
  );
}
