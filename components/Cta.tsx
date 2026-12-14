import Link from 'next/link';
import { wa } from '@/lib/content';
import { localePath, type Locale } from '@/lib/i18n';

export function Cta({ topic = 'usaha saya', locale = 'id' }: { topic?: string; locale?: Locale }) {
  const en = locale === 'en';
  return (
    <section className="cta">
      <div className="wrap">
        <h2>{en ? 'Tell us about your business challenge. We will help find a solution.' : 'Ceritakan masalah usaha Anda, kami bantu carikan solusinya'}</h2>
        <p>{en ? 'Your initial consultation is free, with no obligation. We usually reply within one business day.' : 'Konsultasi awal gratis dan tanpa komitmen. Kami balas dalam 1×24 jam.'}</p>
        <div className="actions center">
          <a className="btn light big" href={wa(en ? `Hi DiginIdea, I would like to discuss ${topic}.` : `Halo DiginIdea, saya ingin konsultasi soal ${topic}.`)}>{en ? 'Book a WhatsApp consultation' : 'Konsultasi gratis via WhatsApp'}</a>
          <Link className="btn outline-light big" href={localePath(en ? '/contact/' : '/kontak/', locale)}>{en ? 'Fill out a short form' : 'Isi formulir singkat'}</Link>
        </div>
      </div>
    </section>
  );
}
