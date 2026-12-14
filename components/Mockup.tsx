// Ilustrasi dengan data contoh, bukan proyek klien. Ganti dengan screenshot asli jika sudah ada.
export function Mockup({ locale = 'id' }: { locale?: 'en' | 'id' }) {
  const en = locale === 'en';
  return (
    <figure className="mock">
      <div className="screen" role="img" aria-label={en ? 'Illustration of a sales dashboard and mobile app' : 'Ilustrasi dashboard penjualan dan aplikasi HP'}>
        <div className="dash">
          <b>{en ? 'Today’s sales' : 'Penjualan hari ini'}</b>
          <strong>Rp2.450.000</strong>
          <div className="bars">{[40, 62, 48, 75, 58, 90, 70].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
          <p><span>{en ? 'Low stock' : 'Stok menipis'}</span><span>3</span></p>
          <p><span>{en ? 'New orders' : 'Pesanan baru'}</span><span>5</span></p>
        </div>
        <div className="phone">
          <b>{en ? 'Orders' : 'Pesanan'}</b>
          {(en ? ['Table 4', 'Room 12', 'Order #31'] : ['Meja 4', 'Kamar 12', 'Order #31']).map(x => <p key={x}>{x}<em>{en ? 'New' : 'Baru'}</em></p>)}
          <span>{en ? '+ Add' : '+ Tambah'}</span>
        </div>
      </div>
      <figcaption>{en ? 'Illustration using sample data' : 'Ilustrasi tampilan dengan data contoh'}</figcaption>
    </figure>
  );
}
