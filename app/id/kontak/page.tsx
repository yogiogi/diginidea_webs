import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { site, wa } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/id/kontak/', { title: 'Kontak & Konsultasi Gratis', description: 'Konsultasi gratis pembuatan aplikasi dan website untuk usaha Anda. Chat WhatsApp atau isi formulir singkat, kami balas dalam 1×24 jam.' });

export default function Page() {
  return (
    <section className="wrap split top">
      <div>
        <h1>Mari bicarakan usaha Anda</h1>
        <p className="lead">Konsultasi awal gratis dan tanpa komitmen. Kami balas dalam 1×24 jam.</p>
        <ol className="list next">
          <li>Isi formulir singkat atau langsung chat WhatsApp.</li>
          <li>Kami tanyakan cara kerja usaha Anda dan masalah yang ingin diselesaikan.</li>
          <li>Anda menerima saran fitur dan pembahasan biaya berdasarkan kebutuhan.</li>
        </ol>
        <p>{site.location}<br />
          {site.email && <><a href={`mailto:${site.email}`}>{site.email}</a><br /></>}
          <a href={wa('Halo DiginIdea, saya ingin konsultasi gratis.')}>WhatsApp +62 857-3754-2272</a></p>
      </div>
      <div className="card"><ContactForm /></div>
    </section>
  );
}
