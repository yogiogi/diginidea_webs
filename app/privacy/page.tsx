import type { Metadata } from 'next';
import { siteEn } from '@/lib/content-en';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/privacy/', {
  title: 'Privacy Policy',
  description: 'How DiginIdea Solutions handles data submitted through contact forms and visitor analytics.',
});

export default function Page() {
  return (
    <article className="wrap narrow prose">
      <h1>Privacy policy</h1>
      <h2>Contact form</h2>
      <p>Form details are not stored on this website. They are assembled into a WhatsApp message that you choose to send.</p>
      <h2>Visitor analytics</h2>
      <p>If enabled, we use Google Analytics to understand which pages are visited and when WhatsApp buttons are clicked. Google Analytics may use cookies.</p>
      <h2>How we use your data</h2>
      <p>Information you send is used only to respond to your inquiry and prepare a proposal. You can ask us to delete it.</p>
      <h2>Contact</h2>
      <p>{siteEn.name}, {siteEn.location}. Get in touch through our Contact page.</p>
    </article>
  );
}
