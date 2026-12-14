# DiginIdea website (Next.js, static export)

The site defaults to English on the existing URLs. Indonesian pages are available under `/id/`; use the EN / ID switch in the header to move between equivalent pages.

    npm install
    cp .env.example .env.local   # email bisnis dan ID Google Analytics
    npm run dev                  # http://localhost:3000
    npm run build                # hasil statis di folder out/

Semua teks, harga, layanan, artikel, dan FAQ: `lib/content.ts`.
Halaman layanan baru: tambah entri di `solutions`. Artikel baru: tambah di `articles`.
Redirect URL lama: `public/_redirects` (Cloudflare/Netlify) atau folder `deploy/` (Nginx/IIS).

## Sebelum go-live
- [ ] Cek semua klaim dan jawaban FAQ, termasuk fitur di halaman layanan
- [ ] Isi email dan ID Analytics di .env.local
- [ ] Sesuaikan kebijakan privasi
- [ ] Ganti ilustrasi hero dengan screenshot proyek asli (bila boleh)
- [ ] Isi harga paket (`pricing[].plans[].price`, 0 = belum final) dan durasi (`duration`) di `lib/content.ts`
- [ ] Sesuaikan isi fitur tiap paket website dan aplikasi (masih draf)
- [ ] Isi testimoni asli
- [ ] Ganti logo teks dan `app/icon.svg` dengan logo resmi

## Setelah go-live
- [ ] Google Business Profile
- [ ] Search Console: kirim sitemap.xml
- [ ] Cek volume kata kunci di Keyword Planner
