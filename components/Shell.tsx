'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site, solutions, wa } from '@/lib/content';
import { siteEn, solutionsEn } from '@/lib/content-en';
import { localeFromPath, localePath, type Locale } from '@/lib/i18n';

const navigation: Record<Locale, [string, string][]> = {
  en: [['Services', '/#services'], ['Pricing', '/#pricing'], ['Portfolio', '/portfolio/'], ['Articles', '/articles/'], ['Contact', '/contact/']],
  id: [['Layanan', '/#layanan'], ['Harga', '/#harga'], ['Portofolio', '/portofolio/'], ['Artikel', '/artikel/'], ['Kontak', '/kontak/']],
};

export function Header() {
  const pathname = usePathname() ?? '/';
  const locale = localeFromPath(pathname);
  const targetLocale = locale === 'en' ? 'id' : 'en';
  const switchPath = localePath(pathname, targetLocale);
  const text = locale === 'en'
    ? { aria: 'Main navigation', consultation: 'Book a consultation', message: 'Hi DiginIdea, I would like to discuss my business needs.' }
    : { aria: 'Utama', consultation: 'Konsultasi gratis', message: 'Halo DiginIdea, saya ingin konsultasi untuk usaha saya.' };

  return (
    <header className="header">
      <div className="wrap bar">
        <Link href={localePath('/', locale)} className="logo" aria-label={`${site.name}, ${locale === 'en' ? 'home' : 'ke beranda'}`}>Digin<b>Idea</b></Link>
        <nav aria-label={text.aria}>
          {navigation[locale].map(([label, href]) => <Link key={href} href={localePath(href, locale)}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label="Language">
            <Link href={localePath(pathname, 'en')} aria-current={locale === 'en' ? 'page' : undefined}>EN</Link>
            <span aria-hidden="true">|</span>
            <Link href={localePath(pathname, 'id')} aria-current={locale === 'id' ? 'page' : undefined}>ID</Link>
          </div>
          <a className="btn small only-desktop" href={wa(text.message)}>{text.consultation}</a>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const pathname = usePathname() ?? '/';
  const locale = localeFromPath(pathname);
  const en = locale === 'en';
  const localizedSite = en ? siteEn : site;
  const localizedSolutions = en ? solutionsEn : solutions;
  const path = (value: string) => localePath(value, locale);
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <p className="logo">Digin<b>Idea</b></p>
          <p>{en ? 'Custom apps and websites for businesses in Bali and across Indonesia.' : 'Jasa pembuatan aplikasi dan website untuk usaha di Bali dan seluruh Indonesia.'}</p>
          <p>{localizedSite.location}</p>
        </div>
        <div>
          <p className="ftitle">{en ? 'Services' : 'Layanan'}</p>
          <ul>{localizedSolutions.map(x => <li key={x.slug}><Link href={path(`/${x.slug}/`)}>{x.title}</Link></li>)}</ul>
        </div>
        <div>
          <p className="ftitle">{en ? 'Company' : 'Perusahaan'}</p>
          <ul>
            <li><Link href={path(en ? '/portfolio/' : '/portofolio/')}>{en ? 'Portfolio' : 'Portofolio'}</Link></li>
            <li><Link href={path(en ? '/articles/' : '/artikel/')}>{en ? 'Articles & guides' : 'Artikel & panduan'}</Link></li>
            <li><Link href={path(en ? '/#pricing' : '/#harga')}>{en ? 'Pricing plans' : 'Paket harga'}</Link></li>
            <li><Link href={path(en ? '/privacy/' : '/privasi/')}>{en ? 'Privacy policy' : 'Kebijakan privasi'}</Link></li>
          </ul>
        </div>
        <div>
          <p className="ftitle">{en ? 'Contact us' : 'Hubungi kami'}</p>
          <ul>
            <li><a href={wa(en ? 'Hi DiginIdea, I would like to discuss my project.' : 'Halo DiginIdea, saya ingin konsultasi.')}>WhatsApp +62 857-3754-2272</a></li>
            {localizedSite.email && <li><a href={`mailto:${localizedSite.email}`}>{localizedSite.email}</a></li>}
            <li><Link href={path(en ? '/contact/' : '/kontak/')}>{en ? 'Contact form' : 'Formulir kontak'}</Link></li>
          </ul>
        </div>
      </div>
      <p className="wrap copy">© {new Date().getFullYear()} {localizedSite.name}. {en ? 'Free initial consultation. Replies within one business day.' : 'Konsultasi awal gratis, dibalas dalam 1×24 jam.'}</p>
    </footer>
  );
}

export function WaButton() {
  const pathname = usePathname() ?? '/';
  const locale = localeFromPath(pathname);
  const en = locale === 'en';
  return (
    <div className="float">
      <Link className="btn ghost only-mobile" href={localePath(en ? '/#pricing' : '/#harga', locale)}>{en ? 'View plans' : 'Lihat paket'}</Link>
      <a className="wa" href={wa(en ? 'Hi DiginIdea, I would like to discuss my business needs.' : 'Halo DiginIdea, saya ingin konsultasi untuk usaha saya.')}>{en ? 'Chat on WhatsApp' : 'Chat WhatsApp'}</a>
    </div>
  );
}
