// Semua teks website ada di file ini. Ubah di sini, tidak perlu menyentuh komponen.
export const site = {
  name: 'DiginIdea Solutions',
  url: 'https://diginidea.com',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '', // diisi di .env.local
  whatsapp: '6285737542272',
  location: 'Badung, Bali, Indonesia',
  description:
    'Jasa pembuatan aplikasi kasir, booking, dan website untuk usaha di Bali. Konsultasi awal via WhatsApp, desain disetujui dulu, garansi bug.',
};

export const wa = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

// Layanan dalam bahasa pemilik usaha, bukan bahasa developer.
export const services = [
  ['Aplikasi Android & iPhone', 'Pelanggan atau tim Anda bisa memesan, mencatat, dan memantau langsung dari HP.'],
  ['Sistem online untuk kelola usaha', 'Stok, pesanan, dan data pelanggan tersimpan di satu tempat, bisa dibuka lewat browser.'],
  ['Menghubungkan sistem Anda', 'Aplikasi yang sudah dipakai bisa saling bertukar data, tanpa input dua kali.'],
  ['Laporan otomatis', 'Ringkasan penjualan dan operasional siap dibaca, tanpa rekap manual.'],
  ['Perawatan & bantuan', 'Setelah aplikasi dipakai, kami bantu perbaikan dan penambahan fitur.'],
  ['Keamanan data', 'Data usaha dan pelanggan Anda dilindungi dengan pengaturan akses dan enkripsi.'],
];

// [judul, keluhan, solusinya, slug halaman layanan]
export const problems = [
  ['Stok masih dicatat di buku?', 'Selisih baru ketahuan di akhir bulan, dan sulit dilacak penyebabnya.', 'Stok berkurang otomatis setiap ada penjualan.', 'jasa-aplikasi-kasir'],
  ['Booking masih lewat chat satu per satu?', 'Jadwal bentrok dan calon pelanggan menunggu balasan terlalu lama.', 'Tamu melihat jadwal kosong dan memesan sendiri.', 'jasa-website-hotel'],
  ['Rekap laporan makan waktu?', 'Data tersebar di nota, Excel, dan WhatsApp, lalu harus digabung manual.', 'Laporan harian tersusun sendiri di dashboard.', 'jasa-sistem-informasi'],
];

// Baris "cocok untuk" di bawah hero, agar orang awam langsung merasa "ini untuk usaha saya".
export const industries = [
  ['Toko & warung', 'jasa-aplikasi-kasir'], ['Kafe & resto', 'jasa-aplikasi-kasir'],
  ['Villa & hotel', 'jasa-website-hotel'], ['Jasa & tour', 'jasa-website-hotel'],
  ['Klinik', 'jasa-sistem-informasi'], ['Logistik', 'jasa-sistem-informasi'],
  ['Koperasi & instansi', 'jasa-sistem-informasi'], ['Startup', 'jasa-aplikasi-mobile-bali'],
];

// Alasan memilih. Hanya klaim yang sudah tercantum di paket dan cara kerja.
export const reasons = [
  ['Bahasa usaha, bukan bahasa teknis', 'Anda cukup menceritakan cara kerja usaha. Kami yang menerjemahkannya jadi fitur.'],
  ['Lihat tampilannya dulu', 'Contoh tampilan Anda setujui sebelum dibangun, jadi tidak ada kejutan di akhir.'],
  ['Progres terlihat tiap minggu', 'Update rutin, sehingga Anda tahu persis sejauh mana pekerjaan berjalan.'],
  ['Tetap didampingi setelah jadi', 'Ada garansi bug, plus pilihan perawatan lanjutan setelah aplikasi dipakai.'],
];

export const steps = [
  ['Ceritakan kebutuhan', 'Konsultasi gratis. Kami petakan masalah usaha Anda dan fitur yang benar-benar perlu.'],
  ['Lihat desain, lalu dibangun', 'Anda menyetujui contoh tampilan dulu. Setelah itu ada update progres tiap minggu.'],
  ['Dipakai dan didampingi', 'Aplikasi diterbitkan, dengan garansi bug dan pilihan perawatan lanjutan.'],
];

export const stack = ['Flutter', 'Dart', 'React.js', 'Next.js', 'ASP.NET Core', 'NestJS', 'Node.js', 'PostgreSQL', 'SQL Server', 'Firebase', 'Azure DevOps', 'Docker', 'REST API', 'Supabase', 'IIS / VPS'];

// PAKET HARGA, dipisah per jenis karena harga website dan aplikasi berbeda.
// price: angka dalam rupiah, harga "mulai dari". Biarkan 0 selama paket belum final:
//   kartu menampilkan "Hubungi untuk penawaran", dan angka harga tidak muncul di bagian mana pun (schema Google juga tidak).
//   Begitu diisi (misal 5_000_000), otomatis tampil "Mulai Rp5 juta" di kartu dan masuk schema Google.
// custom: true untuk paket "sesuai kebutuhan" yang memang tidak punya harga awal.
// duration: estimasi pengerjaan, contoh '2–3 minggu'. Kosong = tidak ditampilkan.
// Isi fitur paket di bawah ini masih DRAF, sesuaikan dengan paket Anda.
type Plan = { name: string; for: string; price: number; custom?: boolean; duration: string; example: string; featured?: boolean; yes: string[] };
export const pricing: { key: 'website' | 'aplikasi'; label: string; intro: string; plans: Plan[] }[] = [
  { key: 'website', label: 'Website', intro: 'Agar usaha mudah ditemukan di Google, menjelaskan layanan, dan menerima pesanan.',
    plans: [
      { name: 'Website Profil Usaha', for: 'Usaha jasa, toko, kafe, dan villa', price: 0, duration: '',
        example: 'Contoh: profil usaha, daftar layanan, lokasi, dan tombol WhatsApp',
        yes: ['Halaman profil, layanan, dan kontak', 'Tombol WhatsApp', 'Tampil rapi di HP', 'Siap dibaca Google'] },
      { name: 'Website + Pemesanan', for: 'Villa, hotel, tour, dan jasa dengan jadwal', price: 0, duration: '', featured: true,
        example: 'Contoh: tamu melihat kamar kosong lalu memesan sendiri',
        yes: ['Semua isi Website Profil Usaha', 'Halaman kamar atau layanan beserta harga', 'Formulir atau sistem pemesanan', 'Dashboard jadwal dan pemesanan'] },
      { name: 'Website Khusus', for: 'Kebutuhan yang tidak ada di paket lain', price: 0, custom: true, duration: '',
        example: 'Contoh: portal anggota, katalog besar, atau banyak bahasa',
        yes: ['Fitur sesuai kebutuhan', 'Terhubung ke sistem yang sudah ada', 'Dashboard admin'] },
    ] },
  { key: 'aplikasi', label: 'Aplikasi & Sistem', intro: 'Untuk pekerjaan harian: kasir, stok, booking, data lapangan, sampai laporan otomatis.',
    plans: [
      { name: 'Aplikasi Sederhana', for: 'Mulai dari satu kebutuhan utama', price: 0, duration: '',
        example: 'Contoh: aplikasi pencatatan atau booking sederhana',
        yes: ['1 platform (Android, iPhone, atau web)', 'Hingga 5 fitur utama, misalnya kasir, stok, dan laporan', 'Garansi bug'] },
      { name: 'Aplikasi Lengkap', for: 'Usaha yang sedang berkembang', price: 0, duration: '', featured: true,
        example: 'Contoh: kasir + stok + laporan, bisa dibuka di web dan HP',
        yes: ['Android, iPhone, dan web', 'Server dan database sendiri', 'Dashboard admin', 'Garansi bug lebih panjang'] },
      { name: 'Sistem Skala Besar', for: 'Banyak cabang, perusahaan, atau instansi', price: 0, custom: true, duration: '',
        example: 'Contoh: sistem informasi banyak unit atau cabang',
        yes: ['Modul sesuai kebutuhan', 'Terhubung ke sistem yang sudah ada', 'Bantuan prioritas', 'Pengamanan data tingkat lanjut'] },
    ] },
];

/** "Mulai Rp5 juta" dari 5_000_000. */
export const rupiah = (n: number) =>
  `Mulai Rp${n >= 1_000_000 ? `${(n / 1_000_000).toLocaleString('id-ID')} juta` : n.toLocaleString('id-ID')}`;

export const projects = [
  { title: 'E-Wallet & Merchant Ecosystem', sector: 'Keuangan digital', type: 'mobile', role: 'Lead Software Engineer / Fullstack',
    desc: 'Dompet digital terintegrasi dengan jaringan merchant, dilengkapi dashboard admin untuk transaksi, mutasi, dan pengguna.',
    tech: ['Flutter', 'Node.js', 'MySQL', 'React'] },
  { title: 'Truckking: Fleet & Logistics Tracking', sector: 'Logistik', type: 'web', role: 'Backend Engineer / Technical Lead',
    desc: 'Pelacakan armada dan rute pengiriman, manajemen data klien serta vendor, dan dashboard admin.',
    tech: ['NestJS', 'PostgreSQL', 'React'] },
  { title: 'Smallholder Data Collection', sector: 'Survei lapangan', type: 'mobile', role: 'Android / Fullstack Developer',
    desc: 'Pengumpulan data sosial-ekonomi di lapangan secara offline-first, lalu sinkron otomatis saat ada internet.',
    tech: ['Android', 'SQLite', '.NET API', 'MySQL'] },
  { title: 'AgriLog: Buku Kebun Offline', sector: 'Pertanian', type: 'mobile', role: 'Android Developer',
    desc: 'Catatan digital ringan untuk kondisi lahan dan hasil panen tanpa bergantung pada jaringan.',
    tech: ['Android', 'XML', 'SQLite'] },
  { title: 'Field Operations Dashboard', sector: 'Operasional lapangan', type: 'web', role: 'Fullstack / Backend Developer',
    desc: 'Monitoring aktivitas lapangan real-time dengan grafik, filter multi-variabel, dan hak akses pengguna.',
    tech: ['.NET', 'MySQL', 'HTML/CSS/JS'] },
  { title: 'Hospitality Service Booking', sector: 'Pariwisata Bali', type: 'web', role: 'Web Developer',
    desc: 'Website profil dan alur booking untuk agensi jasa lokal di Bali.',
    tech: ['WordPress'] },
];

export const ndaNote =
  'Sebagian proyek dibuat untuk kebutuhan internal atau klien enterprise. Nama aplikasi, identitas klien, dan data sensitif disamarkan sesuai NDA.';

// Jangan diisi testimoni karangan. Section ini otomatis tersembunyi selama kosong.
export const testimonials: { quote: string; name: string; role: string }[] = [];

// Cek jawabannya sesuai kebijakan Anda, lalu tambahkan soal termin bayar & hak source code.
export const faqs = [
  ['Berapa biaya membuat website atau aplikasi?', 'Biaya website dan aplikasi berbeda, tergantung jenis dan jumlah fitur yang dibutuhkan. Setelah kebutuhan dibahas, kami menyusun estimasi biayanya.'],
  ['Apakah konsultasi awal berbayar?', 'Tidak. Konsultasi awal gratis dan kami balas dalam 1×24 jam.'],
  ['Saya tidak paham teknologi. Apakah tetap bisa?', 'Bisa. Anda cukup menceritakan cara kerja usaha. Kami jelaskan dengan bahasa sehari-hari, dan Anda menyetujui contoh tampilan sebelum aplikasi dibangun.'],
  ['Apakah cocok untuk usaha kecil?', 'Cocok. Ada paket website dan aplikasi sederhana untuk usaha yang ingin mulai dari fitur yang paling sering dipakai, lalu dikembangkan bertahap.'],
  ['Bagaimana saya memantau progres?', 'Pengembangan berjalan dalam sprint mingguan dengan update progres rutin.'],
  ['Apakah ada garansi?', 'Ada garansi bug, lamanya tergantung paket. Perawatan lanjutan bersifat opsional.'],
  ['Apakah melayani klien di luar Bali?', 'Ya. Konsultasi dan update progres bisa dilakukan online, jadi lokasi tidak menjadi kendala.'],
];

// FAQ yang sama di setiap halaman layanan, ditambahkan setelah FAQ khusus layanan.
const commonFaq = [
  ['Berapa biayanya?', 'Tergantung jumlah fitur dan platform yang dibutuhkan. Biaya dibahas setelah kebutuhan dan ruang lingkup proyek dipetakan.'],
  ['Apakah saya harus paham teknis?', 'Tidak. Anda cukup menjelaskan cara kerja usaha. Kami yang menyusun fiturnya dan menunjukkan contoh tampilan lebih dulu.'],
];

// Satu halaman per layanan, untuk pencarian Google. Tambah entri baru = halaman baru.
// metaDesc: 140–160 karakter untuk hasil Google. intro: paragraf pembuka berisi kata kunci.
export const solutions = [
  { slug: 'jasa-aplikasi-kasir', nav: 'Toko & warung', title: 'Jasa Pembuatan Aplikasi Kasir',
    desc: 'Aplikasi kasir dan stok yang dibuat sesuai cara kerja toko, warung, atau kafe Anda.',
    metaDesc: 'Jasa pembuatan aplikasi kasir untuk toko, warung, kafe, dan resto di Bali. Stok, penjualan, dan laporan harian di satu tempat. Konsultasikan kebutuhan Anda.',
    intro: 'Aplikasi kasir siap pakai sering memaksa usaha mengikuti cara kerja aplikasinya. Kami membalik urutannya: alur kasir, stok, dan laporan disusun mengikuti cara toko Anda berjalan hari ini, lalu dibuat lebih cepat dan rapi.',
    related: 'biaya-membuat-aplikasi', pricing: 'aplikasi' as const,
    pains: ['Stok sering tidak cocok dengan catatan', 'Sulit tahu barang paling laku', 'Rekap penjualan dikerjakan malam hari'],
    features: ['Transaksi kasir', 'Stok masuk dan keluar', 'Laporan penjualan harian', 'Hak akses pemilik dan kasir'],
    faq: [['Apakah bisa dipakai tanpa internet?', 'Bisa dirancang offline-first: data disimpan di perangkat, lalu disinkronkan saat ada koneksi. Sampaikan kebutuhan ini saat konsultasi.'], ...commonFaq] },
  { slug: 'jasa-website-hotel', nav: 'Hotel & penginapan', title: 'Jasa Website & Booking Hotel di Bali',
    desc: 'Website dan alur pemesanan untuk villa, penginapan, dan penyedia jasa di Bali.',
    metaDesc: 'Jasa website dan sistem booking untuk villa, hotel, dan penginapan di Bali. Tamu cek ketersediaan dan memesan sendiri, jadwal kamar tidak bentrok. Konsultasi gratis.',
    intro: 'Tamu ingin jawaban cepat: kamar kosong atau tidak, berapa harganya, dan bagaimana memesan. Website yang rapi dengan alur pemesanan yang jelas mengurangi chat berulang dan membantu penginapan Anda ditemukan di Google.',
    related: 'website-atau-aplikasi', pricing: 'website' as const,
    pains: ['Tamu bertanya ketersediaan lewat chat berulang kali', 'Jadwal kamar rawan bentrok', 'Usaha sulit ditemukan di Google'],
    features: ['Halaman kamar dan fasilitas', 'Formulir atau sistem pemesanan', 'Tombol WhatsApp', 'Dashboard jadwal dan pemesanan'],
    faq: [['Apakah bisa tersambung ke OTA?', 'Tergantung akses API yang disediakan platform tersebut. Kami cek dulu sebelum memberi estimasi.'], ...commonFaq] },
  { slug: 'jasa-aplikasi-mobile-bali', nav: 'Aplikasi mobile', title: 'Jasa Pembuatan Aplikasi Mobile di Bali',
    desc: 'Aplikasi Android dan iPhone untuk bisnis, startup, dan instansi di Bali.',
    metaDesc: 'Jasa pembuatan aplikasi Android dan iPhone di Bali untuk bisnis, startup, dan instansi. Desain disetujui dulu, update progres mingguan, sampai terbit di toko aplikasi.',
    intro: 'Punya ide aplikasi tapi belum tahu mulai dari mana? Kami bantu memilah fitur yang benar-benar perlu untuk versi pertama, menunjukkan contoh tampilan, lalu membangun dan menerbitkannya ke Play Store dan App Store.',
    related: 'website-atau-aplikasi', pricing: 'aplikasi' as const,
    pains: ['Ide sudah ada, tapi belum tahu mulai dari mana', 'Tim lapangan masih memakai formulir kertas', 'Pelanggan ingin memesan dari HP'],
    features: ['Desain tampilan sebelum dibangun', 'Android dan iPhone', 'Bisa bekerja offline bila dibutuhkan', 'Bantuan penerbitan ke Play Store dan App Store'],
    faq: [['Apakah sekalian diterbitkan ke toko aplikasi?', 'Ya, proses publish ke Play Store atau App Store termasuk tahap go-live. Biaya akun developer dari Google dan Apple terpisah.'], ...commonFaq] },
  { slug: 'jasa-sistem-informasi', nav: 'Klinik, logistik & instansi', title: 'Jasa Pembuatan Sistem Informasi',
    desc: 'Sistem informasi dan dashboard untuk klinik, logistik, pertanian, koperasi, dan instansi.',
    metaDesc: 'Jasa pembuatan sistem informasi dan dashboard untuk klinik, logistik, pertanian, koperasi, dan instansi. Data terpusat, laporan otomatis, hak akses per peran.',
    intro: 'Ketika data setiap bagian tersimpan terpisah, pimpinan harus menunggu rekap untuk mengambil keputusan. Sistem informasi menyatukan data itu, menampilkannya di dashboard, dan mengatur siapa boleh melihat apa.',
    related: 'biaya-membuat-aplikasi', pricing: 'aplikasi' as const,
    pains: ['Data tiap bagian terpisah', 'Pimpinan menunggu rekap untuk mengambil keputusan', 'Hak akses data tidak jelas'],
    features: ['Data terpusat', 'Dashboard dan laporan', 'Hak akses per peran', 'Terhubung ke sistem yang sudah ada'],
    faq: [['Apakah data lama bisa dipindahkan?', 'Umumnya bisa, misalnya dari Excel atau database lama. Kami periksa dulu format dan kualitas datanya.'], ...commonFaq] },
];

// updated: isi saat artikel direvisi (dipakai untuk dateModified dan sitemap).
export const articles = [
  { slug: 'biaya-membuat-aplikasi', date: '2026-12-14', updated: '2026-12-14', service: 'jasa-aplikasi-kasir',
    title: 'Berapa Biaya Membuat Aplikasi untuk Usaha?',
    desc: 'Kisaran harga membuat aplikasi untuk usaha, faktor yang membuatnya naik, dan cara menghemat anggaran tanpa mengorbankan fitur penting.',
    body: [
      ['Website dan aplikasi berbeda harganya', 'Website profil usaha umumnya paling terjangkau karena isinya informasi dan tombol kontak. Website dengan sistem pemesanan butuh lebih banyak pekerjaan. Aplikasi untuk pekerjaan harian, seperti kasir dan stok, dihitung dari jumlah fitur dan platformnya. Sistem untuk banyak cabang atau instansi dihitung sesuai kebutuhan.'],
      ['Yang membuat harga naik', 'Jumlah platform (web, Android, iPhone), jumlah fitur, kebutuhan server dan database sendiri, sambungan ke sistem lain seperti pembayaran atau aplikasi akuntansi, serta tingkat pengamanan data. Semakin banyak peran pengguna, misalnya pemilik, kasir, dan gudang, semakin banyak juga tampilan yang perlu dibuat.'],
      ['Cara menghemat', 'Mulai dari fitur yang dipakai setiap hari. Tulis daftar pekerjaan yang paling sering membuat Anda repot, lalu jadikan itu versi pertama. Fitur tambahan dibangun setelah versi pertama terbukti berguna. Sistem berbasis web yang nyaman dibuka di HP juga sering lebih hemat daripada membuat aplikasi Android dan iPhone sekaligus.'],
      ['Biaya setelah aplikasi jadi', 'Siapkan anggaran untuk server, domain, akun toko aplikasi (Google Play dan Apple), serta perawatan. Tanyakan rinciannya sebelum proyek dimulai, supaya tidak ada biaya yang baru ketahuan belakangan.'],
      ['Pertanyaan sebelum menandatangani', 'Apa saja yang termasuk dalam harga? Berapa lama garansinya? Bagaimana termin pembayarannya? Siapa pemilik kode dan data setelah proyek selesai? Jawaban tertulis untuk pertanyaan ini melindungi Anda dan pembuat aplikasinya.'],
    ] },
  { slug: 'website-atau-aplikasi', date: '2026-12-14', updated: '2026-12-14', service: 'jasa-website-hotel',
    title: 'Website atau Aplikasi, Mana yang Dibuat Lebih Dulu?',
    desc: 'Panduan singkat untuk pemilik usaha memilih antara website dan aplikasi HP sebelum mengeluarkan anggaran.',
    body: [
      ['Pilih website jika', 'Tujuan utama Anda adalah ditemukan di Google, menjelaskan produk atau layanan, dan menerima pertanyaan calon pelanggan. Website bisa dibuka siapa saja tanpa perlu mengunduh apa pun.'],
      ['Pilih aplikasi jika', 'Pengguna akan membukanya berulang kali setiap hari, butuh notifikasi, memakai kamera atau lokasi, atau harus tetap bisa dipakai tanpa internet, misalnya untuk tim lapangan.'],
      ['Jalan tengah', 'Sistem berbasis web yang nyaman dibuka di HP sering cukup untuk versi pertama, dan lebih hemat. Jika nanti penggunanya bertambah dan butuh fitur khusus HP, versi aplikasi bisa dibangun dengan data yang sama.'],
      ['Contoh di Bali', 'Villa dan penginapan biasanya lebih dulu butuh website agar ditemukan tamu. Toko dan kafe lebih dulu butuh aplikasi kasir yang dipakai karyawan setiap hari. Tim lapangan di pertanian atau logistik butuh aplikasi yang bisa bekerja offline.'],
    ] },
];
