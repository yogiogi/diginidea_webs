import type { Metadata } from 'next';
import { site } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/id/privasi/', { title: 'Kebijakan Privasi', description: 'Cara DiginIdea Solutions mengelola data dari formulir kontak dan statistik pengunjung.' });

// Draf. Sesuaikan dengan praktik Anda sebelum tayang.
export default function Page() {
  return (
    <article className="wrap narrow prose">
      <h1>Kebijakan privasi</h1>
      <h2>Formulir kontak</h2>
      <p>Isi formulir tidak disimpan di website ini. Data dirangkai menjadi pesan WhatsApp yang Anda kirim sendiri.</p>
      <h2>Statistik pengunjung</h2>
      <p>Jika diaktifkan, kami memakai Google Analytics untuk melihat halaman yang dikunjungi dan klik tombol WhatsApp. Google Analytics dapat memakai cookie.</p>
      <h2>Penggunaan data</h2>
      <p>Informasi yang Anda kirim hanya dipakai untuk menjawab pertanyaan dan menyiapkan penawaran. Anda bisa meminta data tersebut dihapus.</p>
      <h2>Kontak</h2>
      <p>{site.name}, {site.location}. Hubungi kami lewat halaman Kontak.</p>
    </article>
  );
}
