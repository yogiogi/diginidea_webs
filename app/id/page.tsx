import type { Metadata } from 'next';
import { LocaleLink as Link } from '@/components/LocaleLink';
import { Cta } from '@/components/Cta';
import { Faq } from '@/components/Faq';
import { Mockup } from '@/components/Mockup';
import { Pricing } from '@/components/Pricing';
import { faqs, industries, problems, projects, reasons, services, solutions, stack, steps, testimonials, wa } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/id/', {
  title: 'Jasa Pembuatan Aplikasi & Website di Bali',
  description: 'Jasa pembuatan aplikasi kasir, booking, dan website untuk usaha di Bali. Konsultasi awal via WhatsApp, desain disetujui dulu, garansi bug.',
});

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Software house lokal di Badung, Bali</p>
            <h1>Jasa pembuatan aplikasi &amp; website di Bali untuk usaha Anda</h1>
            <p className="lead">Kasir, booking, stok, sampai laporan otomatis, dibuat sesuai cara kerja usaha Anda. Pekerjaan yang dulu dicatat manual jadi rapi dan bisa dipantau dari HP.</p>
            <div className="actions">
              <a className="btn big" href={wa('Halo DiginIdea, saya ingin konsultasi gratis untuk usaha saya.')}>Konsultasi gratis via WhatsApp</a>
              <Link className="btn ghost big" href="/#harga">Lihat paket</Link>
            </div>
            <p className="micro">Gratis dan tanpa komitmen. Dibalas dalam 1×24 jam.</p>
            <ul className="ticks"><li>Penawaran sesuai kebutuhan</li><li>Desain disetujui dulu</li><li>Garansi bug</li><li>Update progres mingguan</li></ul>
          </div>
          <Mockup />
        </div>
      </section>

      <section className="fit" aria-labelledby="cocok">
        <div className="wrap">
          <h2 id="cocok" className="label">Cocok untuk</h2>
          <ul className="chips big">
            {industries.map(([name, slug]) => <li key={name}><Link href={`/${slug}/`}>{name}</Link></li>)}
          </ul>
        </div>
      </section>

      <section className="wrap">
        <h2>Apakah usaha Anda mengalami ini?</h2>
        <p className="sublead">Tiga keluhan yang paling sering kami dengar dari pemilik usaha, dan bagaimana aplikasi membantu.</p>
        <div className="grid three">
          {problems.map(([t, d, fix, slug]) => (
            <article className="card problem" key={t}>
              <h3>{t}</h3><p>{d}</p>
              <p className="fix"><b>Setelah pakai aplikasi:</b> {fix}</p>
              <Link href={`/${slug}/`}>Lihat solusinya →</Link>
            </article>
          ))}
        </div>
      </section>

      <section id="layanan" className="band">
        <div className="wrap">
          <h2>Solusi sesuai jenis usaha</h2>
          <p className="sublead">Pilih yang paling mirip dengan usaha Anda. Belum yakin? Ceritakan saja lewat WhatsApp.</p>
          <div className="grid two">
            {solutions.map(x => (
              <Link className="card link" key={x.slug} href={`/${x.slug}/`}>
                <small>{x.nav}</small><h3>{x.title}</h3><p>{x.desc}</p><span>Selengkapnya →</span>
              </Link>
            ))}
          </div>
          <h2 className="sub">Yang bisa kami bantu</h2>
          <div className="grid">
            {services.map(([t, d]) => <article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2>Kenapa pemilik usaha memilih DiginIdea</h2>
        <div className="grid four">
          {reasons.map(([t, d], i) => <article className="reason" key={t}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></article>)}
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Contoh proyek yang pernah dibangun</h2>
          <p className="sublead">Dari keuangan digital, logistik, sampai pertanian dan pariwisata.</p>
          <div className="grid three">
            {projects.slice(0, 3).map(p => <article className="card" key={p.title}><small>{p.sector}</small><h3>{p.title}</h3><p>{p.desc}</p></article>)}
          </div>
          <p className="more"><Link href="/portofolio/">Lihat semua proyek →</Link></p>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="wrap">
          <h2>Kata klien</h2>
          <div className="grid">
            {testimonials.map(t => <figure className="card" key={t.name}><blockquote>{t.quote}</blockquote><figcaption>{t.name}, {t.role}</figcaption></figure>)}
          </div>
        </section>
      )}

      <section id="harga" className="wrap">
        <h2>Paket website dan aplikasi</h2>
        <p className="sublead">Biaya website dan aplikasi berbeda, tergantung fitur yang dibutuhkan. Ceritakan kebutuhan Anda agar ruang lingkup dan biayanya bisa dibahas.</p>
        <Pricing />
        <p className="included"><b>Semua paket:</b> konsultasi gratis, contoh tampilan sebelum dibangun, update progres mingguan, dan garansi bug.</p>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Cara kerja dalam 3 langkah</h2>
          <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
          <details><summary>Teknologi yang kami pakai (untuk tim teknis)</summary><ul className="chips">{stack.map(s => <li key={s}>{s}</li>)}</ul></details>
        </div>
      </section>

      <Faq items={faqs} />
      <Cta />
    </>
  );
}
