'use client';
import { FormEvent } from 'react';
import { solutions, wa } from '@/lib/content';
import { solutionsEn } from '@/lib/content-en';
import { track } from '@/lib/track';
import type { Locale } from '@/lib/i18n';

// Tanpa backend: isi form dirangkai jadi pesan WhatsApp. Hanya nama yang wajib.
export function ContactForm({ locale = 'id' }: { locale?: Locale }) {
  const en = locale === 'en';
  const choices = en ? solutionsEn : solutions;
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    track('klik_whatsapp');
    window.location.href = wa(
      en
        ? [`Hi DiginIdea, my name is ${d.get('nama')}.`, `Business type: ${d.get('jenis')}`,
          `What I need: ${d.get('produk')}`, d.get('pesan')].filter(Boolean).join('\n')
        : [`Halo DiginIdea, saya ${d.get('nama')}.`, `Kebutuhan: ${d.get('jenis')}`,
          `Yang ingin dibuat: ${d.get('produk')}`, d.get('pesan')].filter(Boolean).join('\n'),
    );
  }
  return (
    <form className="form" onSubmit={submit}>
      <label>{en ? 'Name' : 'Nama'}<input name="nama" required autoComplete="name" /></label>
      <label>{en ? 'What type of business?' : 'Untuk usaha apa?'}
        <select name="jenis">{choices.map(x => <option key={x.slug}>{x.nav}</option>)}<option>{en ? 'Other' : 'Lainnya'}</option></select>
      </label>
      <label>{en ? 'What would you like to build?' : 'Yang ingin dibuat'}
        <select name="produk">{en
          ? <><option>Not sure yet, I need advice</option><option>Website</option><option>Website + booking</option><option>Mobile app</option><option>System / dashboard</option></>
          : <><option>Belum tahu, minta saran</option><option>Website</option><option>Website + pemesanan</option><option>Aplikasi HP</option><option>Sistem / dashboard</option></>}</select>
      </label>
      <label>{en ? 'Tell us a little more (optional)' : 'Ceritakan sedikit (opsional)'}<textarea name="pesan" rows={4} /></label>
      <button className="btn big" type="submit">{en ? 'Send via WhatsApp' : 'Kirim lewat WhatsApp'}</button>
      <p className="micro">{en ? 'Only your name is required. This website does not store your data.' : 'Hanya nama yang wajib diisi. Data tidak disimpan di website ini.'}</p>
    </form>
  );
}
