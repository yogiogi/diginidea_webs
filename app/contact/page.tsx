import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { siteEn, wa } from '@/lib/content-en';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/contact/', {
  title: 'Contact & Consultation',
  description: 'Discuss a custom app or website for your business. Message us on WhatsApp or use the short contact form; we usually reply within one business day.',
});

export default function Page() {
  return (
    <section className="wrap split top">
      <div>
        <h1>Let’s talk about your business</h1>
        <p className="lead">Your initial consultation is free, with no obligation. We usually reply within one business day.</p>
        <ol className="list next">
          <li>Fill out the short form or message us on WhatsApp.</li>
          <li>We will ask how your business works and what you would like to improve.</li>
          <li>You will receive feature suggestions and a discussion of costs based on your needs.</li>
        </ol>
        <p>{siteEn.location}<br />
          {siteEn.email && <><a href={`mailto:${siteEn.email}`}>{siteEn.email}</a><br /></>}
          <a href={wa('Hi DiginIdea, I would like to discuss a project.')}>WhatsApp +62 857-3754-2272</a></p>
      </div>
      <div className="card"><ContactForm locale="en" /></div>
    </section>
  );
}
