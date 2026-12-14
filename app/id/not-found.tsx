import { LocaleLink as Link } from '@/components/LocaleLink';
import { solutions, wa } from '@/lib/content';

export default function NotFound() {
  return (
    <section className="wrap narrow">
      <h1>Halaman tidak ditemukan</h1>
      <p className="lead">Alamatnya mungkin sudah berubah. Coba salah satu halaman ini:</p>
      <ul className="list">
        <li><Link href="/">Beranda</Link></li>
        {solutions.map(solution => <li key={solution.slug}><Link href={`/${solution.slug}/`}>{solution.title}</Link></li>)}
        <li><Link href="/#harga">Paket harga</Link></li>
      </ul>
      <a className="btn" href={wa('Halo DiginIdea, saya ingin konsultasi.')}>Tanya langsung via WhatsApp</a>
    </section>
  );
}
