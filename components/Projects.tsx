'use client';
import { useState } from 'react';
import { projects } from '@/lib/content';
import { projectsEn } from '@/lib/content-en';
import type { Locale } from '@/lib/i18n';

const filters = {
  en: [['all', 'All'], ['mobile', 'Mobile apps'], ['web', 'Web & dashboards']],
  id: [['all', 'Semua'], ['mobile', 'Aplikasi Mobile'], ['web', 'Web & Dashboard']],
};

export function ProjectList({ locale = 'id' }: { locale?: Locale }) {
  const en = locale === 'en';
  const items = en ? projectsEn : projects;
  const [f, setF] = useState('all');
  return (
    <>
      <div className="filters">
        {filters[locale].map(([key, label]) => (
          <button key={key} aria-pressed={f === key} onClick={() => setF(key)}>{label}</button>
        ))}
      </div>
      <div className="grid">
        {items.filter(p => f === 'all' || p.type === f).map(p => (
          <article className="card" key={p.title}>
            <small>{p.sector}</small>
            <h2 className="h3">{p.title}</h2>
            <p>{p.desc}</p>
            <p className="role">{en ? 'Our role:' : 'Peran kami:'} {p.role}</p>
            <ul className="chips">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
          </article>
        ))}
      </div>
    </>
  );
}
