import type { Metadata, Viewport } from 'next';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/open-sans/400.css';
import '@fontsource/open-sans/600.css';
import './globals.css';
import { Header, Footer, WaButton } from '@/components/Shell';
import { pricingEn, siteEn, solutionsEn } from '@/lib/content-en';
import { Analytics } from '@/components/Analytics';
import { LocaleDocument } from '@/components/LocaleDocument';

export const metadata: Metadata = {
  metadataBase: new URL(siteEn.url),
  title: { default: `Custom App & Website Development in Bali | ${siteEn.name}`, template: `%s | ${siteEn.name}` },
  description: siteEn.description,
  keywords: ['custom app development Bali', 'website development Bali', 'POS app', 'villa booking website', 'software studio Bali'],
  openGraph: { type: 'website', locale: 'en_US', siteName: siteEn.name },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: '#4f5fc4' };

const prices = pricingEn.flatMap(group => group.plans.map(plan => plan.price)).filter(price => price > 0);

const jsonLd = [
  {
    '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': `${siteEn.url}/#business`,
    name: siteEn.name, url: siteEn.url, description: siteEn.description, telephone: `+${siteEn.whatsapp}`,
    ...(siteEn.email && { email: siteEn.email }),
    image: `${siteEn.url}/opengraph-image.png`, logo: `${siteEn.url}/icon.svg`,
    ...(prices.length > 0 && { priceRange: `IDR ${Math.min(...prices).toLocaleString('en-US')}+` }),
    address: { '@type': 'PostalAddress', addressLocality: 'Badung', addressRegion: 'Bali', addressCountry: 'ID' },
    areaServed: [{ '@type': 'State', name: 'Bali' }, { '@type': 'Country', name: 'Indonesia' }],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: solutionsEn.map(solution => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: solution.title, url: `${siteEn.url}/${solution.slug}/` },
      })),
    },
  },
  { '@context': 'https://schema.org', '@type': 'WebSite', name: siteEn.name, url: siteEn.url, inLanguage: 'en',
    publisher: { '@id': `${siteEn.url}/#business` } },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LocaleDocument>
          <a className="skip" href="#isi">Skip to content</a>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
          <Header />
          <main id="isi">{children}</main>
          <Footer />
          <WaButton />
          <Analytics />
        </LocaleDocument>
      </body>
    </html>
  );
}
