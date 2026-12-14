'use client';
import { useState } from 'react';
import { pricing, rupiah, wa } from '@/lib/content';
import { pricingEn } from '@/lib/content-en';
import type { Locale } from '@/lib/i18n';

type Group = (typeof pricing)[number] | (typeof pricingEn)[number];

/** Kartu paket satu kelompok. Harga 0 = belum final, arahkan calon klien untuk meminta penawaran. */
export function PlanGrid({ group, locale = 'id' }: { group: Group; locale?: Locale }) {
  const en = locale === 'en';
  const currency = (n: number) => en
    ? `From IDR ${n.toLocaleString('en-US')}`
    : rupiah(n);
  return (
    <div className="grid three">
      {group.plans.map(p => (
        <article className={p.featured ? 'card featured' : 'card'} key={p.name}>
          {p.featured && <p className="badge">Rekomendasi kami</p>}
          <h3>{p.name}</h3>
          <p>{p.for}</p>
          <p className="price">{p.price > 0 ? currency(p.price) : p.custom ? (en ? 'Tailored to your needs' : 'Sesuai kebutuhan') : (en ? 'Contact us for a quote' : 'Hubungi untuk penawaran')}</p>
          {p.duration && <p>{en ? 'Estimated timeline:' : 'Estimasi pengerjaan:'} {p.duration}</p>}
          <p className="example">{p.example}</p>
          <ul className="list check">{p.yes.map(x => <li key={x}>{x}</li>)}</ul>
          <a className={p.featured ? 'btn' : 'btn ghost'} href={wa(en ? `Hi DiginIdea, I would like to ask about the ${p.name} plan.` : `Halo DiginIdea, saya ingin tanya biaya paket ${p.name}.`)}>{en ? `Ask about ${p.name}` : `Tanya biaya ${p.name}`}</a>
        </article>
      ))}
    </div>
  );
}

/** Tab Website / Aplikasi. Kedua kelompok tetap ada di HTML (bagus untuk Google), yang tidak aktif disembunyikan. */
export function Pricing({ locale = 'id' }: { locale?: Locale }) {
  const en = locale === 'en';
  const groups = en ? pricingEn : pricing;
  const [active, setActive] = useState(groups[0].key);
  return (
    <>
      <div className="filters tabs" role="tablist" aria-label="Jenis layanan">
        {groups.map(g => (
          <button key={g.key} id={`tab-${g.key}`} role="tab" aria-selected={active === g.key} aria-controls={`${en ? 'price' : 'harga'}-${g.key}`}
            aria-pressed={active === g.key} onClick={() => setActive(g.key)}>{g.label}</button>
        ))}
      </div>
      {groups.map(g => (
        <div key={g.key} id={`${en ? 'price' : 'harga'}-${g.key}`} role="tabpanel" aria-labelledby={`tab-${g.key}`} hidden={active !== g.key}>
          <p className="group-intro">{g.intro}</p>
          <PlanGrid group={g} locale={locale} />
        </div>
      ))}
    </>
  );
}
